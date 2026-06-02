import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse } from '../model/api-error.model';

/**
 * Extracts a user-facing message from an HTTP error response.
 *
 * @param error failed HTTP response
 * @param fallback message when the body has no usable text
 * @returns localized or API-provided error message
 */
export function getHttpErrorMessage(
	error: HttpErrorResponse,
	fallback: string,
): string {
	const body = error.error;

	if (isApiErrorResponse(body)) {
		return body.message;
	}

	if (typeof body === 'string' && body.trim().length > 0) {
		return body;
	}

	if (typeof error.message === 'string' && error.status === 0) {
		return 'No se pudo conectar con el servidor. Comprueba que el backend esté en ejecución.';
	}

	return fallback;
}

function isApiErrorResponse(value: unknown): value is ApiErrorResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'message' in value &&
		typeof (value as ApiErrorResponse).message === 'string'
	);
}
