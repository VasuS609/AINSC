/**
 * Centralized error handling for API and runtime errors
 */

export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode?: number,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function isNetworkError(error: unknown): error is Error {
  return error instanceof Error && error.message.includes('Network');
}

export function isApiError(error: unknown): error is { status: number; error: { message: string } } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof (error as any).status === 'number'
  );
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) return error.message;
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'An unexpected error occurred';
}
