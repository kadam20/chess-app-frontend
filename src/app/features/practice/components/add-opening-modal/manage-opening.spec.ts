import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageOpening } from './manage-opening';

describe('ManageOpening', () => {
    let component: ManageOpening;
    let fixture: ComponentFixture<ManageOpening>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ManageOpening],
        }).compileComponents();

        fixture = TestBed.createComponent(ManageOpening);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
