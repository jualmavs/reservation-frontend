/**
 * Services offered by the reservation system.
 */
export const RESERVATION_SERVICES = [
	'Corte de cabello',
	'Masaje relajante',
	'Limpieza dental',
	'Entrenamiento personal',
	'Facial de spa',
	'Manicura y pedicura',
	'Consulta nutricional',
] as const;

export type ReservationServiceOption = (typeof RESERVATION_SERVICES)[number];
