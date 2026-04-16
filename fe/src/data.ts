import type { Difficulty, Question, QuestionCount, Subject } from './types';

export const SUBJECTS: Subject[] = [
  { id: 'navigation', label: 'Navigation', icon: '⚓', description: 'Rules, signals, and seamanship basics' },
  { id: 'engineering', label: 'Engineering', icon: '⚙️', description: 'Machinery, systems, and maintenance' },
  { id: 'electrical', label: 'Electrical', icon: '🔌', description: 'Power, safety, and circuit fundamentals' },
  { id: 'general', label: 'General Aptitude', icon: '🧠', description: 'Reasoning and core problem-solving' },
];

const QUOTES = [
  { text: 'Discipline is choosing what you want most over what you want now.', source: 'Abraham Lincoln' },
  { text: 'Success is the sum of small efforts repeated day in and day out.', source: 'Robert Collier' },
  { text: 'The expert in anything was once a beginner.', source: 'Helen Hayes' },
  { text: 'Do not stop when you are tired. Stop when you are done.', source: 'Anonymous' },
] as const;

const FALLBACK_QUESTIONS: Record<string, Question[]> = {
  general: [
    {
      id: 'g1',
      text: 'Which number comes next in the sequence 2, 4, 8, 16, ?',
      order: 1,
      topic: 'general',
      difficulty: 'easy',
      options: [
        { id: 'g1o1', text: '24', isCorrect: false, order: 1 },
        { id: 'g1o2', text: '32', isCorrect: true, order: 2 },
        { id: 'g1o3', text: '30', isCorrect: false, order: 3 },
        { id: 'g1o4', text: '36', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 'g2',
      text: 'If all sailors are disciplined and Ravi is a sailor, what follows?',
      order: 2,
      topic: 'general',
      difficulty: 'easy',
      options: [
        { id: 'g2o1', text: 'Ravi is disciplined', isCorrect: true, order: 1 },
        { id: 'g2o2', text: 'Ravi is not disciplined', isCorrect: false, order: 2 },
        { id: 'g2o3', text: 'No conclusion', isCorrect: false, order: 3 },
        { id: 'g2o4', text: 'All disciplined are sailors', isCorrect: false, order: 4 },
      ],
    },
  ],
};

function normalizeDifficulty(question: Question, difficulty: Difficulty): boolean {
  if (difficulty === 'all') return true;
  return question.difficulty === difficulty;
}

function repeatQuestions(input: Question[], targetCount: number): Question[] {
  if (input.length >= targetCount) {
    return input.slice(0, targetCount);
  }

  const output: Question[] = [];
  let index = 0;
  while (output.length < targetCount) {
    const base = input[index % input.length];
    output.push({ ...base, id: `${base.id}-${output.length + 1}`, order: output.length + 1 });
    index++;
  }
  return output;
}

export function getQuestionsForSubject(subjectId: string, count: QuestionCount, difficulty: Difficulty): Question[] {
  const base = FALLBACK_QUESTIONS[subjectId] ?? FALLBACK_QUESTIONS.general;
  const filtered = base.filter((q) => normalizeDifficulty(q, difficulty));
  const source = filtered.length > 0 ? filtered : base;
  return repeatQuestions(source, count);
}

export function getRandomQuote() {
  const index = Math.floor(Math.random() * QUOTES.length);
  return QUOTES[index];
}
