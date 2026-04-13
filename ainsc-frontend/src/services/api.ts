import type { Question, Difficulty, ApiResponse } from '../types';
import { getQuestionsForSubject as getMockQuestions } from '../data';

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

// ─── Generic fetch wrapper ─────────────────────────────────────────────────────

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    ...options,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message ?? `Request failed: ${res.status}`);
  }

  const json: ApiResponse<T> = await res.json();
  if (!json.success) throw new Error('API returned failure');
  return json.data;
}

// ─── Questions API ─────────────────────────────────────────────────────────────

export async function fetchQuestions(
  subjectId: string,
  count: number,
  difficulty: Difficulty
): Promise<Question[]> {
  const params = new URLSearchParams({
    topic: subjectId,
    count: String(count),
    ...(difficulty !== 'all' && { difficulty }),
  });

  try {
    const questions = await apiFetch<Question[]>(`/questions?${params}`);
    if (questions.length > 0) {
      return questions;
    }
  } catch {
    // Fall back below.
  }

  // Keep app usable when backend/database is not ready or unseeded.
  await new Promise((r) => setTimeout(r, 400));
  return getMockQuestions(subjectId, count, difficulty);
}

// ─── Submit quiz result ────────────────────────────────────────────────────────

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

// Export the raw fetch utility for future use
export { apiFetch };
