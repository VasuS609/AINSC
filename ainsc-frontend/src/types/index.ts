// ─── Domain types ────────────────────────────────────────────────────────────

export type Difficulty = 'easy' | 'medium' | 'hard' | 'all';
export type QuestionCount = 10 | 20 | 50;

export interface Option {
  id: number;
  text: string;
  emoji?: string;
  isCorrect: boolean;
  order: number;
}

export interface Question {
  id: number;
  text: string;
  order: number;
  options: Option[];
  difficulty?: Difficulty;
  topic?: string;
}

export interface Subject {
  id: string;
  label: string;
  icon: string;          // emoji icon
  description: string;
}

// ─── Quiz session ─────────────────────────────────────────────────────────────

export interface AnswerRecord {
  questionId: number;
  questionText: string;
  chosenOptionId: number;
  chosenOptionText: string;
  correctOptionText: string;
  isCorrect: boolean;
  topic?: string;
}

export interface QuizSession {
  subjectId: string;
  subjectLabel: string;
  difficulty: Difficulty;
  questionCount: QuestionCount;
  questions: Question[];
  answers: AnswerRecord[];
  currentIndex: number;
}

// ─── Result ───────────────────────────────────────────────────────────────────

export interface QuizResult {
  totalAttempted: number;
  correct: number;
  incorrect: number;
  score: number;           // percentage 0-100
  weakArea?: string;
  answers: AnswerRecord[];
  subjectLabel: string;
}

// ─── API shapes ───────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  error: { code: string; message: string };
}

// ─── Theme ────────────────────────────────────────────────────────────────────

export type Theme = 'light' | 'dark';
