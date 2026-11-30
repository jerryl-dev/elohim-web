import { HttpErrorResponse } from '@angular/common/http';

export function apiErrorMessage(err: HttpErrorResponse, fallback: string): string {
  const body = err.error;

  if (body && Array.isArray(body.errors) && body.errors.length > 0) {
    return body.errors
      .map((e: { field: string; defaultMessage: string }) => `${e.field}: ${e.defaultMessage}`)
      .join('. ');
  }

  if (body && typeof body.message === 'string' && body.message) {
    return body.message;
  }

  return fallback;
}