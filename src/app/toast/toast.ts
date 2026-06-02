import {
	ChangeDetectionStrategy,
	Component,
	inject,
} from '@angular/core';
import { ToastService } from '../service/toast.service';

/**
 * Displays global toast notifications from {@link ToastService}.
 */
@Component({
	selector: 'app-toast',
	imports: [],
	templateUrl: './toast.html',
	styleUrl: './toast.css',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toast {
	protected readonly toastService = inject(ToastService);

	/** @param id toast identifier */
	protected dismiss(id: number): void {
		this.toastService.dismiss(id);
	}
}
