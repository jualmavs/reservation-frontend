import { HttpErrorResponse } from '@angular/common/http';
import {
	ChangeDetectionStrategy,
	Component,
	inject,
	signal,
} from '@angular/core';
import {
	FormBuilder,
	ReactiveFormsModule,
	Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { RESERVATION_SERVICES } from '../constants/reservation-services';
import { CreateReservationRequest } from '../model/reservation.model';
import { ReservationService } from '../service/reservation.service';
import { ToastService } from '../service/toast.service';
import { getHttpErrorMessage } from '../utils/http-error.util';

/**
 * Reactive form to create a new reservation.
 */
@Component({
	selector: 'app-reservation-form',
	imports: [ReactiveFormsModule, RouterLink],
	templateUrl: './reservation-form.html',
	styleUrl: './reservation-form.css',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReservationForm {
	private readonly fb = inject(FormBuilder);
	private readonly reservationService = inject(ReservationService);
	private readonly toastService = inject(ToastService);
	private readonly router = inject(Router);

	protected readonly services = RESERVATION_SERVICES;
	protected readonly submitting = signal(false);

	protected readonly form = this.fb.nonNullable.group({
		nombreCliente: ['', [Validators.required, Validators.maxLength(120)]],
		fecha: ['', Validators.required],
		hora: ['', Validators.required],
		servicio: ['', Validators.required],
	});

	/** Submits the form when valid and calls the reservation API. */
	protected onSubmit(): void {
		if (this.form.invalid) {
			this.form.markAllAsTouched();
			return;
		}

		const { nombreCliente, fecha, hora, servicio } = this.form.getRawValue();
		const request: CreateReservationRequest = {
			customerName: nombreCliente.trim(),
			date: fecha,
			time: this.normalizeTime(hora),
			service: servicio,
		};

		this.submitting.set(true);

		this.reservationService
			.createReservation(request)
			.pipe(finalize(() => this.submitting.set(false)))
			.subscribe({
				next: () => {
					this.toastService.showSuccess('Reserva creada correctamente.');
					void this.router.navigate(['/']);
				},
				error: (error: HttpErrorResponse) => {
					this.toastService.showError(
						getHttpErrorMessage(
							error,
							'No se pudo guardar la reserva. Inténtalo de nuevo.',
						),
					);
				},
			});
	}

	/** @param controlName form control key */
	protected isInvalid(controlName: keyof typeof this.form.controls): boolean {
		const control = this.form.controls[controlName];
		return control.invalid && control.touched;
	}

	private normalizeTime(time: string): string {
		return time.length === 5 ? `${time}:00` : time;
	}
}
