function normalizeApiBaseUrl(value?: string): string {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return '';

  if (trimmed === '/api') return '/api';

  try {
    const url = new URL(trimmed);
    const pathname = url.pathname.replace(/\/+$/, '');

    if (!pathname || pathname === '/') {
      url.pathname = '/api';
    }

    return url.toString().replace(/\/+$/, '');
  } catch {
    return trimmed.replace(/\/+$/, '');
  }
}

const apiBaseUrl = import.meta.env.DEV
  ? normalizeApiBaseUrl(import.meta.env.VITE_API_URL)
  : '';

export const APP_CONFIG = {
  /** API base URL */
  API_BASE_URL: apiBaseUrl || '/api',

  /** Request timeout in milliseconds */
  REQUEST_TIMEOUT: 30000,

  /** Network retry attempts */
  RETRY_ATTEMPTS: 3,
} as const;

export const SCREEN_NAMES = {
  HOME: 'home',
  SUBJECT: 'subject',
  LOADING: 'loading',
  QUIZ: 'quiz',
  RESULT: 'result',
} as const;
