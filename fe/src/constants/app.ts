
export const APP_NAME = 'AINSC';
export const APP_VERSION = '2026'; 
export const APP_TITLE = `${APP_NAME}-${APP_VERSION}`;

export const APP_CONFIG = {
  /** API base URL (auto-configured during dev) */
  API_BASE_URL: import.meta.env.VITE_API_URL ?? '/api',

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
