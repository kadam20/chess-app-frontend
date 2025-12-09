import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { NavigationItem } from '../navigation-item/navigation-item';
import { ExternalNavigation } from '../external-navigation/external-navigation';
import { Popover } from 'primeng/popover';
import { LocalstorageService } from '@/layout/services/localstorage.service';
import { LayoutService, RouteEnum } from '@/layout/services/layout.service';

@Component({
    selector: 'app-header',
    imports: [Button, NavigationItem, ExternalNavigation, Popover],
    templateUrl: './header.html',
})
export class Header {
    localStorageService = inject(LocalstorageService);
    layoutService = inject(LayoutService);

    isDarkMode = this.layoutService.isDarkMode;

    internalRoutes = [
        {
            icon: 'pi pi-home',
            route: RouteEnum.PRACTICE,
            label: 'Practice',
        },
        {
            icon: 'pi pi-chart-bar',
            route: RouteEnum.STATS,
            label: 'Statistics',
        },
    ];

    externalRoutes = [
        {
            icon: 'pi pi-crown',
            route: 'https://www.chess.com/member/kadam20',
            label: 'Chess.com',
        },
        {
            icon: 'pi pi-graduation-cap',
            route: 'https://lichess.org/@/kadam20',
            label: 'Lichess',
        },
    ];

    toggleDarkMode() {
        this.layoutService.toggleDarkMode();
    }

    saveRoute(route: RouteEnum) {
        this.layoutService.saveRoute(route);
    }
}
