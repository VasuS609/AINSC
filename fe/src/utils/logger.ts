/**
 * Simple logging utility for debugging and monitoring
 */

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

const isDevelopment = import.meta.env.DEV;

function formatLog(level: LogLevel, message: string, data?: unknown): void {
  const timestamp = new Date().toISOString();
  const prefix = `[${timestamp}] ${level}:`;

  if (isDevelopment) {
    const style = {
      DEBUG: 'color: gray',
      INFO: 'color: blue',
      WARN: 'color: orange',
      ERROR: 'color: red; font-weight: bold',
    }[level];

    console.log(`%c${prefix} ${message}`, style, data ?? '');
  }
}

export const logger = {
  debug: (message: string, data?: unknown) => formatLog(LogLevel.DEBUG, message, data),
  info: (message: string, data?: unknown) => formatLog(LogLevel.INFO, message, data),
  warn: (message: string, data?: unknown) => formatLog(LogLevel.WARN, message, data),
  error: (message: string, data?: unknown) => formatLog(LogLevel.ERROR, message, data),
};
