import { Component, inject } from '@angular/core';
import { PracticeSidebar } from './components/practice-sidebar/practice-sidebar';
import { PracticeStore } from './stores/practice.store';
import { Board } from '@/layout/components/board/board';
import { Tag } from 'primeng/tag';
import { Button } from 'primeng/button';

@Component({
    selector: 'app-practice',
    imports: [PracticeSidebar, Board, Tag, Button],
    templateUrl: './practice.html',
    styleUrl: './practice.scss',
})
export class Practice {
    private readonly _practiceStore = inject(PracticeStore);
    readonly currentMoveSequence = this._practiceStore.currentMoveSequence;
    readonly selectedOpening = this._practiceStore.selectedOpening;
}
