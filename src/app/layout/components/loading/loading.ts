import { LayoutService } from '@/layout/services/layout.service';
import { Component, inject } from '@angular/core';

@Component({
    selector: 'app-loading',
    standalone: true,
    template: `
        <div [class]="isDarkMode ? 'loader' : 'loader-light'"></div>
        <div>Loading{{ dots }}</div>
    `,
    styles: [
        `
            .loader {
                width: 100px;
                aspect-ratio: 1;
                color: var(--p-primary-color);
                border: 2px solid;
                box-sizing: border-box;
                background: repeating-conic-gradient(#0000 0 90deg, currentColor 0 180deg),
                    repeating-conic-gradient(currentColor 0 90deg, #0000 0 180deg);
                background-size: 16px 16px;
                background-position: 0 0;
                animation: l7 2s infinite;
            }

            @keyframes l7 {
                100% {
                    background-position: 0px 32px, 16px 0px;
                }
            }
        `,
    ],
})
export class Loading {
    isDarkMode = inject(LayoutService).isDarkMode;

    dots = '';
    private step = 0;

    constructor() {
        setInterval(() => {
            this.step = (this.step + 1) % 4;
            this.dots = '.'.repeat(this.step === 0 ? 1 : this.step);
        }, 500);
    }
}
