import { Opening } from '@/models';
import { Component, DestroyRef, inject, input, output, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { Toast } from 'primeng/toast';
import { ConfirmPopup } from 'primeng/confirmpopup';
import { PracticeService } from '@/features/practice/services/practice.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
    selector: 'app-edit-opening',
    imports: [TableModule, Button, Toast, ConfirmPopup],
    templateUrl: './edit-opening.html',
    styleUrl: './edit-opening.scss',
    providers: [ConfirmationService],
})
export class EditOpening {
    private readonly _confirmationService = inject(ConfirmationService);
    private readonly _practiceService = inject(PracticeService);
    private readonly _messageService = inject(MessageService);
    private readonly _destroyRef = inject(DestroyRef);
    openings = input<Opening[]>([]);
    reloadOpenings = output<void>();
    selectedOpenings = signal<Opening[]>([]);

    deleteOpening(openingId: number) {
        this._confirmationService.confirm({
            target: event.currentTarget as EventTarget,
            message: 'Are you sure you want to proceed?',
            icon: 'pi pi-exclamation-triangle',
            rejectButtonProps: {
                label: 'Cancel',
                outlined: true,
            },
            acceptButtonProps: {
                severity: 'danger',
                label: 'Save',
            },
            accept: () => {
                this._practiceService
                    .deleteOpening(openingId)
                    .pipe(takeUntilDestroyed(this._destroyRef))
                    .subscribe({
                        next: () => {
                            this.reloadOpenings.emit();
                            this._messageService.add({
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Opening successfully deleted.',
                            });
                        },
                        error: () => {
                            this._messageService.add({
                                severity: 'error',
                                summary: 'Error',
                                detail: 'Failed to delete opening.',
                            });
                        },
                    });
            },
        });
    }
}
