import type { Subject, Question, Difficulty, QuestionCount, ApiResponse } from '../types';
import { APP_CONFIG } from '../constants';
import { logger } from '../utils/logger';

const BASE_URL = APP_CONFIG.API_BASE_URL;

const SUBJECT_ICONS: Record<string, string> = {
  'naval-orientation': '⚓',
  communication: '📡',
  seamanship: '🧭',
  swimming: '🏊',
};

function shuffleArray<T>(items: readonly T[]): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

// ─── Generic fetch wrapper ─────────────────────────────────────────────────────
/**
 *  Generic API fetch function with error handling and logging
 */
async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  logger.info('API Request', { path, method: options?.method ?? 'GET' });

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      ...options,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      logger.error('API Error Response', { status: res.status, error: err });
      throw new Error(err?.error?.message ?? `Request failed: ${res.status}`);
    }

    const json: ApiResponse<T> = await res.json();
    if (!json.success) {
      logger.error('API Success=false', json);
      throw new Error('API returned failure');
    }

    logger.info('API Success', { path });
    return json.data;
  } catch (err) {
    logger.error('API Fetch Error', err);
    throw err;
  }
}

type BackendOption = {
  id: string;
  text: string;
  emoji?: string | null;
  isCorrect: boolean;
  order: number;
};

type BackendQuestion = {
  id: string;
  text: string;
  category?: string | null;
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD' | null;
  options: BackendOption[];
};

type BackendQuiz = {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  questionCount: number;
};

function normalizeDifficulty(value?: BackendQuestion['difficulty']): Question['difficulty'] {
  if (value === 'EASY') return 'easy';
  if (value === 'MEDIUM') return 'medium';
  if (value === 'HARD') return 'hard';
  return undefined;
}

function normalizeQuestions(questions: BackendQuestion[]): Question[] {
  return shuffleArray(questions).map((question, index) => ({
    id: question.id,
    text: question.text,
    order: index + 1,
    topic: question.category ?? undefined,
    difficulty: normalizeDifficulty(question.difficulty),
    options: shuffleArray(question.options).map((option, optionIndex) => ({
      id: option.id,
      text: option.text,
      emoji: option.emoji ?? '',
      isCorrect: option.isCorrect,
      order: optionIndex + 1,
    })),
  }));
}

export async function fetchSubjects(): Promise<Subject[]> {
  const quizzes = await apiFetch<BackendQuiz[]>('/quiz/subjects');

  return quizzes.map((quiz) => ({
    id: quiz.slug,
    label: quiz.title,
    icon: SUBJECT_ICONS[quiz.slug] ?? '📘',
    description: quiz.description ?? '',
    questionCount: quiz.questionCount,
  }));
}

// ─── Questions API ─────────────────────────────────────────────────────────────
/**
 * Fetch questions from backend or fall back to mock data
 * @param subjectId - Subject/topic ID
 * @param count - Number of questions to fetch
 * @param difficulty - Difficulty level filter
 */
export async function fetchQuestions(
  subjectId: string,
  count: QuestionCount,
  difficulty: Difficulty
): Promise<Question[]> {
  const params = new URLSearchParams({
    topic: subjectId,
    count: String(count),
    ...(difficulty !== 'all' && { difficulty }),
  });

  try {
    const questions = await apiFetch<BackendQuestion[]>(`/questions?${params}`);
    if (questions.length > 0) {
      return normalizeQuestions(questions);
    }
  } catch (error) {
    logger.warn('Backend questions API failed', error);
  }

  return [];
}

// ─── Submit quiz result ────────────────────────────────────────────────────────
/**
 * Submit quiz answers for scoring
 */
export async function submitQuizResult(payload: {
  answers: { questionId: string | number; optionId: string | number }[];
}): Promise<{ attemptId: string; score: number; weakArea?: string }> {
  const normalizedPayload = {
    answers: payload.answers.map((a) => ({
      questionId: String(a.questionId),
      optionId: String(a.optionId),
    })),
  };

  return apiFetch('/quiz/submit', {
    method: 'POST',
    body: JSON.stringify(normalizedPayload),
  });
}

export { apiFetch };
