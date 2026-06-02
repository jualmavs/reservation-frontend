import { Injectable, signal } from '@angular/core';

/** Toast notification variant. */
export type ToastType = 'error' | 'success';

/** A single toast message shown in the UI. */
export interface ToastMessage {
	id: number;
	message: string;
	type: ToastType;
}

const DEFAULT_DURATION_MS = 6000;

/**
 * Manages global toast notifications.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
	private nextId = 0;

	readonly toasts = signal<ToastMessage[]>([]);

	/**
	 * Shows an error toast and auto-dismisses it after a few seconds.
	 *
	 * @param message user-facing error text
	 */
	showError(message: string): void {
		this.show(message, 'error');
	}

	/**
	 * Shows a success toast and auto-dismisses it after a few seconds.
	 *
	 * @param message user-facing success text
	 */
	showSuccess(message: string): void {
		this.show(message, 'success');
	}

	/**
	 * Removes a toast by identifier.
	 *
	 * @param id toast identifier
	 */
	dismiss(id: number): void {
		this.toasts.update((toasts) => toasts.filter((toast) => toast.id !== id));
	}

	private show(message: string, type: ToastType): void {
		const toast: ToastMessage = {
			id: ++this.nextId,
			message,
			type,
		};

		this.toasts.update((toasts) => [...toasts, toast]);

		window.setTimeout(() => this.dismiss(toast.id), DEFAULT_DURATION_MS);
	}
}
