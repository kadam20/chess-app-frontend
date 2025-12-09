import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticeSidebar } from './practice-sidebar';

describe('PracticeSidebar', () => {
    let component: PracticeSidebar;
    let fixture: ComponentFixture<PracticeSidebar>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PracticeSidebar],
        }).compileComponents();

        fixture = TestBed.createComponent(PracticeSidebar);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
