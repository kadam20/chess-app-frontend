import { Component, DestroyRef, effect, inject, model, signal } from '@angular/core';
import { AddOpeningModal } from '../add-opening-modal/manage-opening';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { ModalService } from '@/layout/services/modal.service';
import { PracticeService } from '../../services/practice.service';
import { MessageService } from 'primeng/api';
import { Opening } from '@/models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, switchMap } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { FloatLabel } from 'primeng/floatlabel';
import { InputText } from 'primeng/inputtext';
import { SelectButton } from 'primeng/selectbutton';
import { Button } from 'primeng/button';
import { OpeningCard } from '../opening-card/opening-card';
import { Loading } from '@/layout/components/loading/loading';
import { Tooltip } from 'primeng/tooltip';
import { PracticeStore } from '../../stores/practice.store';
import { PageState } from '../../stores/practice.store';

enum FilterEnum {
    ALL = 'all',
    WHITE = 'white',
    BLACK = 'black',
}

@Component({
    selector: 'app-practice-sidebar',
    imports: [
        FormsModule,
        FloatLabel,
        InputText,
        SelectButton,
        Button,
        OpeningCard,
        Loading,
        Tooltip,
        AddOpeningModal,
    ],
    templateUrl: './practice-sidebar.html',
    styleUrl: './practice-sidebar.scss',
})
export class PracticeSidebar {
    private readonly _practiceService = inject(PracticeService);
    private readonly _messageService = inject(MessageService);
    private readonly _modalService = inject(ModalService);
    private readonly _destroyRef = inject(DestroyRef);
    private readonly practiceStore = inject(PracticeStore);
    private _dialogRef: DynamicDialogRef;

    readonly selectedOpening = this.practiceStore.selectedOpening;
    readonly pageState = this.practiceStore.pageState;
    readonly openings = this.practiceStore.openings;
    readonly options: { label: string; value: FilterEnum }[] = [
        { label: 'All', value: FilterEnum.ALL },
        { label: 'White', value: FilterEnum.WHITE },
        { label: 'Black', value: FilterEnum.BLACK },
    ];

    PageStateEnum = PageState;
    openedDialogRef: DynamicDialogRef;

    filterOption = model<string>(FilterEnum.ALL);
    filterString = model<string>('');

    displayedOpenings = signal<Opening[]>([]);

    constructor() {
        this._destroyRef.onDestroy(() => {
            this._dialogRef?.close();
        });
        effect(() => {
            this.displayedOpenings.set(this.openings());
        });
    }

    filterByColor(value: FilterEnum) {
        this.filterString.set('');
        this.displayedOpenings.set(this.openings());
        if (value === FilterEnum.ALL) return;
        this.displayedOpenings.set(
            this.openings().filter((o) => o.isForWhite === (value === FilterEnum.WHITE))
        );
    }

    filterByName(name: string) {
        this.filterOption.set(FilterEnum.ALL);
        this.displayedOpenings.set(
            this.openings().filter((o) => o.name.toLowerCase().includes(name.toLowerCase()))
        );
    }

    openEditOpeningsDialog() {
        this.openedDialogRef = this._modalService.openModal(AddOpeningModal, {
            dismissableMask: true,
            modal: true,
            closable: true,
            data: {
                openings: this.openings(),
                reloadOpenings: () => {
                    this.practiceStore.loadOpenings();
                },
            },
            height: '70vh',
            header: 'Manage Openings',
            style: { 'max-height': '970px', width: '700px' },
        });

        this.openedDialogRef.onClose
            .pipe(
                takeUntilDestroyed(this._destroyRef),
                filter((data) => !!data?.formData),
                switchMap((data) => this._practiceService.saveOpening(data.formData))
            )
            .subscribe({
                next: () => {
                    this.practiceStore.loadOpenings();
                    this._messageService.add({
                        severity: 'success',
                        summary: 'Success',
                        detail: 'Opening successfully added.',
                    });
                },
                error: () => {
                    this._messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'Failed to add opening.',
                    });
                },
            });
    }
}
