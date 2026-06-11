import '../config/env.js';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { getSupabaseAdminClient } from '../config/supabase.js';
import { prisma } from '../lib/prisma.js';

type CsvRecord = Record<string, string>;

interface ImportRow {
  categoryId: string;
  question: string;
  options: [string, string, string, string];
  correctOption: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  explanation: string;
}

type ImportTarget = 'prisma' | 'supabase';

interface QuizMeta {
  slug: string;
  title: string;
  description: string;
}

const DEFAULT_QUIZ_DESCRIPTION = 'Imported from CSV';

function createId(): string {
  return randomUUID();
}

function createTimestamp(): string {
  return new Date().toISOString();
}

function parseCsv(content: string): CsvRecord[] {
  const normalized = content.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let index = 0; index < normalized.length; index += 1) {
    const char = normalized[index];
    const nextChar = normalized[index + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          currentField += '"';
          index += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
      continue;
    }

    if (char === ',') {
      currentRow.push(currentField);
      currentField = '';
      continue;
    }

    if (char === '\n') {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
      continue;
    }

    if (char !== '\r') {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  const [headerRow, ...dataRows] = rows;
  if (!headerRow) {
    throw new Error('CSV file is empty');
  }

  const headers = headerRow.map((header) => header.trim());

  return dataRows
    .filter((row) => row.some((cell) => cell.trim().length > 0))
    .map((row) => {
      const record: CsvRecord = {};
      headers.forEach((header, headerIndex) => {
        record[header] = (row[headerIndex] ?? '').trim();
      });
      return record;
    });
}

function toImportRow(record: CsvRecord): ImportRow {
  const categoryId = record.category_id?.trim();
  const question = record.question?.trim();
  const optionA = record.option_a?.trim();
  const optionB = record.option_b?.trim();
  const optionC = record.option_c?.trim();
  const optionD = record.option_d?.trim();
  const correctOption = record['correct-option']?.trim().toUpperCase();
  const difficulty = record.difficulty?.trim().toUpperCase();
  const explanation = record.explanation?.trim();

  if (!categoryId || !question || !optionA || !optionB || !optionC || !optionD || !correctOption || !difficulty) {
    throw new Error(`Invalid CSV row: ${JSON.stringify(record)}`);
  }

  if (difficulty !== 'EASY' && difficulty !== 'MEDIUM' && difficulty !== 'HARD') {
    throw new Error(`Unsupported difficulty value: ${difficulty}`);
  }

  if (!['A', 'B', 'C', 'D'].includes(correctOption)) {
    throw new Error(`Unsupported correct option value: ${correctOption}`);
  }

  return {
    categoryId,
    question,
    options: [optionA, optionB, optionC, optionD],
    correctOption,
    difficulty,
    explanation: explanation ?? '',
  };
}

function titleFromSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => `${part[0]?.toUpperCase() ?? ''}${part.slice(1)}`)
    .join(' ');
}

function parseImportTarget(value: string | undefined): ImportTarget {
  const normalized = value?.trim().toLowerCase();
  if (normalized === 'supabase') {
    return 'supabase';
  }
  return 'prisma';
}

function resolveQuizMeta(records: ImportRow[]): QuizMeta {
  const defaultSlug = records[0]?.categoryId;
  if (!defaultSlug) {
    throw new Error('Unable to resolve quiz slug from CSV rows');
  }

  const slug = process.env.QUIZ_SLUG?.trim() || defaultSlug;

  return {
    slug,
    title: process.env.QUIZ_TITLE?.trim() || titleFromSlug(slug),
    description: process.env.QUIZ_DESCRIPTION?.trim() || DEFAULT_QUIZ_DESCRIPTION,
  };
}

function assertNoError(context: string, error: { message: string } | null): void {
  if (error) {
    throw new Error(`${context}: ${error.message}`);
  }
}

function assertHasData<T>(context: string, data: T | null): T {
  if (data === null) {
    throw new Error(`${context}: operation completed without data`);
  }
  return data;
}

async function importWithPrisma(records: ImportRow[], quiz: QuizMeta): Promise<{ title: string; slug: string }> {
  return prisma.$transaction(async (tx) => {
    await tx.quiz.deleteMany({ where: { slug: quiz.slug } });
    await tx.question.deleteMany({ where: { category: quiz.slug } });

    const createdQuiz = await tx.quiz.create({
      data: {
        title: quiz.title,
        description: quiz.description,
        slug: quiz.slug,
        isPublished: true,
        passingScore: 60,
      },
    });

    for (const [index, row] of records.entries()) {
      const correctIndex = row.correctOption.charCodeAt(0) - 65;

      const question = await tx.question.create({
        data: {
          text: row.question,
          category: row.categoryId,
          difficulty: row.difficulty,
          options: {
            create: row.options.map((optionText, optionIndex) => ({
              text: optionText,
              order: optionIndex + 1,
              isCorrect: optionIndex === correctIndex,
            })),
          },
          ...(row.explanation
            ? {
                explanation: {
                  create: {
                    text: row.explanation,
                  },
                },
              }
            : {}),
        },
      });

      await tx.quizQuestion.create({
        data: {
          quizId: createdQuiz.id,
          questionId: question.id,
          order: index + 1,
        },
      });
    }

    return { title: createdQuiz.title, slug: createdQuiz.slug };
  });
}

async function importWithSupabase(records: ImportRow[], quiz: QuizMeta): Promise<{ title: string; slug: string }> {
  const supabase = getSupabaseAdminClient();

  const existingQuiz = await supabase.from('Quiz').select('id').eq('slug', quiz.slug).maybeSingle();
  assertNoError('Unable to check existing quiz', existingQuiz.error);

  const existingQuizId = existingQuiz.data?.id;
  if (existingQuizId) {
    const deletedQuiz = await supabase.from('Quiz').delete().eq('id', existingQuizId);
    assertNoError('Unable to delete existing quiz', deletedQuiz.error);
  }

  const removedQuestions = await supabase.from('Question').delete().eq('category', quiz.slug);
  assertNoError('Unable to remove old questions', removedQuestions.error);

  const quizId = createId();
  const quizTimestamp = createTimestamp();

  const createdQuiz = await supabase
    .from('Quiz')
    .insert({
      id: quizId,
      title: quiz.title,
      description: quiz.description,
      slug: quiz.slug,
      isArchived: false,
      isPublished: true,
      createdAt: quizTimestamp,
      updatedAt: quizTimestamp,
      passingScore: 60,
    })
    .select('id, title, slug')
    .single();
  assertNoError('Unable to create quiz in Supabase', createdQuiz.error);
  const quizData = createdQuiz.data;
  if (!quizData) {
    throw new Error('Unable to read created quiz: operation completed without data');
  }

  const importedQuizId = quizData.id ?? quizId;

  for (const [index, row] of records.entries()) {
    const correctIndex = row.correctOption.charCodeAt(0) - 65;
    const questionId = createId();
    const questionTimestamp = createTimestamp();

    const createdQuestion = await supabase
      .from('Question')
      .insert({
        id: questionId,
        text: row.question,
        category: row.categoryId,
        type: 'MULTIPLE_CHOICE',
        difficulty: row.difficulty,
        points: 1,
        createdAt: questionTimestamp,
        updatedAt: questionTimestamp,
      })
      .select('id')
      .single();
    assertNoError('Unable to create question in Supabase', createdQuestion.error);
    const questionData = createdQuestion.data;
    if (!questionData) {
      throw new Error('Unable to read created question: operation completed without data');
    }

    const importedQuestionId = questionData.id ?? questionId;

    const createdOptions = await supabase.from('Option').insert(
      row.options.map((optionText, optionIndex) => ({
        id: createId(),
        questionId: importedQuestionId,
        text: optionText,
        order: optionIndex + 1,
        isCorrect: optionIndex === correctIndex,
        createdAt: questionTimestamp,
        updatedAt: questionTimestamp,
      })),
    );
    assertNoError('Unable to create options in Supabase', createdOptions.error);

    if (row.explanation) {
      const createdExplanation = await supabase.from('Explanation').insert({
        id: createId(),
        questionId: importedQuestionId,
        text: row.explanation,
        createdAt: questionTimestamp,
        updatedAt: questionTimestamp,
      });
      assertNoError('Unable to create explanation in Supabase', createdExplanation.error);
    }

    const createdQuizQuestion = await supabase.from('QuizQuestion').insert({
      id: createId(),
      quizId: importedQuizId,
      questionId: importedQuestionId,
      order: index + 1,
    });
    assertNoError('Unable to create quiz-question relation in Supabase', createdQuizQuestion.error);
  }

  return { title: quizData.title, slug: quizData.slug };
}

async function main() {
  const csvPath = process.argv[2] ?? process.env.QUIZ_CSV;
  const target = parseImportTarget(process.env.IMPORT_TARGET);

  if (!csvPath) {
    throw new Error('Provide the CSV path as an argument or set QUIZ_CSV');
  }

  const rawCsv = await readFile(csvPath, 'utf8');
  const records = parseCsv(rawCsv).map(toImportRow);

  if (!records.length) {
    throw new Error('No quiz rows were found in the CSV');
  }

  const quiz = resolveQuizMeta(records);
  const importedQuiz =
    target === 'supabase'
      ? await importWithSupabase(records, quiz)
      : await importWithPrisma(records, quiz);

  console.log(`Imported ${records.length} questions into quiz "${importedQuiz.title}" (${importedQuiz.slug}) using ${target}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });