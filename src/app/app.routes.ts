import { Routes } from '@angular/router';
import { ReservationForm } from './reservation-form/reservation-form';
import { ReservationList } from './reservation-list/reservation-list';

export const routes: Routes = [
	{ path: '', component: ReservationList },
	{ path: 'reservas/nueva', component: ReservationForm },
	{ path: '**', redirectTo: '' },
];
