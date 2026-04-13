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
  // ─── Switch to real backend when ready ────────────────────────────
  // Uncomment this block and remove mock below once backend is live:
  //
  // const params = new URLSearchParams({
  //   topic: subjectId,
  //   count: String(count),
  //   ...(difficulty !== 'all' && { difficulty }),
  // });
  // return apiFetch<Question[]>(`/questions?${params}`);

  // ─── Mock data (no backend needed) ───────────────────────────────
  await new Promise((r) => setTimeout(r, 600)); // simulate network delay
  return getMockQuestions(subjectId, count, difficulty);
}

// ─── Submit quiz result ────────────────────────────────────────────────────────

export async function submitQuizResult(payload: {
  answers: { questionId: number; optionId: number }[];
}): Promise<{ attemptId: string; score: number; weakArea?: string }> {
  // Uncomment when backend is live:
  // return apiFetch('/quiz/submit', {
  //   method: 'POST',
  //   body: JSON.stringify(payload),
  // });

  // Mock response
  await new Promise((r) => setTimeout(r, 300));
  return { attemptId: 'mock-' + Date.now(), score: 0 };
}

// Export the raw fetch utility for future use
export { apiFetch };
