import { inject, Injectable, Type } from '@angular/core';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Injectable({
    providedIn: 'root',
})
export class ModalService {
    private readonly _dialogService = inject(DialogService);

    openModal(component: Type<any>, config?: DynamicDialogConfig): DynamicDialogRef<any> {
        return this._dialogService.open(component, {
            dismissableMask: true,
            modal: true,
            closable: true,
            ...config,
        });
    }
}
