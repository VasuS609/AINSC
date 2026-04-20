import 'dotenv/config';
import { PrismaClient, Difficulty } from '@prisma/client';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const prisma = new PrismaClient();
const CSV_PATH = process.env.SEED_CSV_PATH ?? join(process.cwd(), 'src/lib/prisma/data/questions.csv');
function parseCsvLine(line) {
    const values = [];
    let current = '';
    let inQuotes = false;
    for (let index = 0; index < line.length; index += 1) {
        const char = line[index];
        const nextChar = line[index + 1];
        if (inQuotes) {
            if (char === '"') {
                if (nextChar === '"') {
                    current += '"';
                    index += 1;
                }
                else {
                    inQuotes = false;
                }
            }
            else {
                current += char;
            }
            continue;
        }
        if (char === '"') {
            inQuotes = true;
            continue;
        }
        if (char === ',') {
            values.push(current.trim());
            current = '';
            continue;
        }
        current += char;
    }
    values.push(current.trim());
    return values;
}
function parseCsv(raw) {
    const lines = raw
        .replace(/^\uFEFF/, '')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
    if (lines.length === 0) {
        return [];
    }
    const [headerLine, ...dataLines] = lines;
    if (!headerLine) {
        return [];
    }
    const headers = parseCsvLine(headerLine);
    return dataLines.map((line) => {
        const cells = parseCsvLine(line);
        const row = {};
        headers.forEach((header, index) => {
            row[header] = cells[index] ?? '';
        });
        return {
            slug: row.slug ?? '',
            text: row.text ?? '',
            optionA: row.optionA ?? '',
            optionB: row.optionB ?? '',
            optionC: row.optionC ?? '',
            optionD: row.optionD ?? '',
            correct: row.correct ?? '',
            difficulty: row.difficulty ?? '',
            explanation: row.explanation ?? '',
        };
    });
}
const DIFFICULTY_MAP = {
    Easy: Difficulty.EASY,
    Medium: Difficulty.MEDIUM,
    Hard: Difficulty.HARD,
};
async function main() {
    if (!existsSync(CSV_PATH)) {
        throw new Error(`Seed CSV not found at ${CSV_PATH}. Set SEED_CSV_PATH to a valid file.`);
    }
    const raw = readFileSync(CSV_PATH, 'utf-8');
    const rows = parseCsv(raw).filter((row) => {
        return Boolean(row.slug &&
            row.text &&
            row.optionA &&
            row.optionB &&
            row.optionC &&
            row.optionD &&
            row.correct &&
            row.difficulty);
    }).filter((row) => row.slug !== 'category_id' && row.text !== 'question' && row.correct !== 'correct-option');
    // Group rows by quiz slug
    const bySlug = rows.reduce((acc, row) => {
        const existing = acc[row.slug] ?? [];
        existing.push(row);
        acc[row.slug] = existing;
        return acc;
    }, {});
    for (const [slug, questions] of Object.entries(bySlug)) {
        console.log(`\nSeeding quiz: ${slug} (${questions.length} questions)`);
        // Upsert the quiz
        const quiz = await prisma.quiz.upsert({
            where: { slug },
            update: {},
            create: {
                title: slug
                    .split('-')
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(' '),
                slug,
                isPublished: true,
            },
        });
        for (let i = 0; i < questions.length; i++) {
            const row = questions[i];
            if (!row) {
                continue;
            }
            const optionsToCreate = [
                { letter: 'A', text: row.optionA },
                { letter: 'B', text: row.optionB },
                { letter: 'C', text: row.optionC },
                { letter: 'D', text: row.optionD },
            ];
            // Create question with options and explanation
            const question = await prisma.question.create({
                data: {
                    text: row.text,
                    difficulty: DIFFICULTY_MAP[row.difficulty] ?? Difficulty.MEDIUM,
                    options: {
                        create: optionsToCreate.map((option, idx) => ({
                            text: option.text,
                            isCorrect: option.letter === row.correct.trim().toUpperCase(),
                            order: idx + 1,
                        })),
                    },
                    ...(row.explanation && {
                        explanation: {
                            create: { text: row.explanation },
                        },
                    }),
                },
            });
            // Link question to quiz with order
            await prisma.quizQuestion.create({
                data: {
                    quizId: quiz.id,
                    questionId: question.id,
                    order: i + 1,
                },
            });
            console.log(`  ✓ Q${i + 1}: ${row.text.slice(0, 50)}...`);
        }
    }
    console.log('\n✅ Seeding complete!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map