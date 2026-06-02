import {
	ChangeDetectionStrategy,
	Component,
	inject,
	OnInit,
	signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import {
	ReservationResponse,
	ReservationStatus,
} from '../model/reservation.model';
import { ReservationService } from '../service/reservation.service';

/**
 * Lists reservations in a table and allows cancelling active ones.
 */
@Component({
	selector: 'app-reservation-list',
	imports: [RouterLink],
	templateUrl: './reservation-list.html',
	styleUrl: './reservation-list.css',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReservationList implements OnInit {
	private readonly reservationService = inject(ReservationService);

	protected readonly reservations = signal<ReservationResponse[]>([]);
	protected readonly loading = signal(false);
	protected readonly errorMessage = signal<string | null>(null);
	protected readonly cancellingId = signal<number | null>(null);

	protected readonly ReservationStatus = ReservationStatus;

	ngOnInit(): void {
		this.loadReservations();
	}

	/** Reloads the reservation list from the API. */
	protected loadReservations(): void {
		this.loading.set(true);
		this.errorMessage.set(null);

		this.reservationService
			.getAllReservations()
			.pipe(finalize(() => this.loading.set(false)))
			.subscribe({
				next: (reservations) => this.reservations.set(reservations),
				error: () =>
					this.errorMessage.set(
						'Could not load reservations. Please try again later.',
					),
			});
	}

	/**
	 * Cancels a reservation and refreshes the list on success.
	 *
	 * @param id reservation identifier
	 */
	protected cancelReservation(id: number): void {
		this.cancellingId.set(id);
		this.errorMessage.set(null);

		this.reservationService
			.cancelReservation(id)
			.pipe(finalize(() => this.cancellingId.set(null)))
			.subscribe({
				next: () => this.loadReservations(),
				error: () =>
					this.errorMessage.set(
						'Could not cancel the reservation. Please try again.',
					),
			});
	}

	/** @param reservation row to evaluate */
	protected isActive(reservation: ReservationResponse): boolean {
		return reservation.status === ReservationStatus.ACTIVE;
	}

	/** @param id reservation being cancelled */
	protected isCancelling(id: number): boolean {
		return this.cancellingId() === id;
	}
}
