import { Routes } from '@angular/router';
import { Practice } from './features/practice/practice';
import { Statistic } from './features/statistic/statistic';

export const routes: Routes = [
    {
        path: '',
        title: 'Practice Openings',
        component: Practice,
    },
    {
        path: 'statistic',
        title: 'Player Statistics',
        component: Statistic,
    },
    { path: '**', pathMatch: 'full', redirectTo: '' },
];
