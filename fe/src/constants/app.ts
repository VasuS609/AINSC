/**
 * Application-wide constants and configuration
 */

export const APP_NAME = 'AINSC';
export const APP_VERSION = '1.0.0'; 
export const APP_TITLE = `${APP_NAME}-${APP_VERSION}`;

export const APP_CONFIG = {
  /** API base URL (auto-configured during dev) */
  API_BASE_URL: import.meta.env.VITE_API_URL ?? '/api',

  /** Request timeout in milliseconds */
  REQUEST_TIMEOUT: 30000,

  /** Network retry attempts */
  RETRY_ATTEMPTS: 3,

  /** Mock data fallback delay (ms) to simulate network */
  MOCK_DATA_DELAY: 400,
} as const;

export const SCREEN_NAMES = {
  HOME: 'home',
  SUBJECT: 'subject',
  LOADING: 'loading',
  QUIZ: 'quiz',
  RESULT: 'result',
} as const;

export const ANIMATION_TIMING = {
  FADE_UP_DURATION: 0.5,
  FADE_UP_DELAY_STEP: 0.1,
} as const;
