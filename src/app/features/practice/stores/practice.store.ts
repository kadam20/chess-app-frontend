import { Opening, Variation } from '@/models';
import { inject } from '@angular/core';
import {
    patchState,
    signalStore,
    withComputed,
    withHooks,
    withMethods,
    withProps,
    withState,
} from '@ngrx/signals';
import { PracticeService } from '../services/practice.service';
import { firstValueFrom } from 'rxjs';

interface PracticeState {
    openings: Opening[];
    selectedOpening: Opening | null;
    selectedVariation: Variation | null;
    currentMoveSequence: string[];
    pageState: PageState;
}

export enum PageState {
    LOADING = 'loading',
    ERROR = 'error',
    LOADED = 'loaded',
}

const initialState: PracticeState = {
    openings: [],
    selectedOpening: null,
    selectedVariation: null,
    currentMoveSequence: [],
    pageState: PageState.LOADING,
};

export const PracticeStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withProps(() => ({
        practiceService: inject(PracticeService),
    })),
    withComputed((store) => ({
        openingsCount: () => store.openings().length,
    })),
    withMethods((store) => ({
        loadOpenings: async () => {
            const openings = await firstValueFrom(store.practiceService.getOpenings());
            console.log('Loaded openings:', openings);
            patchState(store, { openings, pageState: PageState.LOADED });
        },
        selectOpening: (opening: Opening) => {
            patchState(store, { selectedOpening: opening, currentMoveSequence: [] });
        },
        updateMoveSequence: (move: string) => {
            const currentSequence = store.currentMoveSequence();
            patchState(store, { currentMoveSequence: [...currentSequence, move] });
        },
        resetMoveSequence: () => {
            patchState(store, { currentMoveSequence: [] });
        },
    })),
    withHooks((store) => ({
        onInit() {
            store.loadOpenings();
        },
    }))
);
