import { Opening } from '@/models';
import { Component, inject, input, output } from '@angular/core';
import { Button } from 'primeng/button';
import { ProgressBar } from 'primeng/progressbar';
import { Tooltip } from 'primeng/tooltip';
import { PracticeStore } from '../../stores/practice.store';

@Component({
    selector: 'app-opening-card',
    imports: [Button, ProgressBar, Tooltip],
    template: `
        <div class="bg-[var(--p-primary-card)] p-5 rounded-xl flex flex-col gap-2">
            <div class="flex justify-between items-center">
                <h2 class="text-xl">{{ opening().name }}</h2>
                <div>
                    <p-button
                        showDelay="500"
                        positionTop="-10"
                        tooltipPosition="top"
                        pTooltip="Edit Opening"
                        [text]="true"
                        size="small"
                        icon="pi pi-pencil"
                        class="ml-2"
                    />
                    <p-button
                        showDelay="500"
                        positionTop="-10"
                        tooltipPosition="top"
                        pTooltip="Start Practicing"
                        [text]="true"
                        size="small"
                        icon="pi pi-caret-right"
                        severity="success"
                        (click)="triggerSelectOpening()"
                    />
                </div>
            </div>
            <p-progressbar
                [style]="{ height: '12px' }"
                [value]="(opening().progress / opening().variations.length) * 100"
            >
                <ng-template #content let-value>
                    <span>{{ opening().progress }}/ {{ opening().variations.length }}</span>
                </ng-template>
            </p-progressbar>
            <div class="flex gap-5">
                <div class="flex items-center gap-1">
                    <p class="text-[var(--p-surface-500)] ">ECO code:</p>
                    <p>{{ opening().ecoCode }}</p>
                </div>
                <div class="flex items-center gap-1">
                    <p class="text-[var(--p-surface-500)] ">Color:</p>
                    <p>{{ opening().isForWhite ? 'White' : 'Black' }}</p>
                </div>
            </div>
        </div>
    `,
})
export class OpeningCard {
    private readonly _practiceStore = inject(PracticeStore);
    opening = input.required<Opening>();

    triggerSelectOpening() {
        this._practiceStore.selectOpening(this.opening());
    }
}
