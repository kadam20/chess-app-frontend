import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOpening } from './add-opening';

describe('AddOpening', () => {
    let component: AddOpening;
    let fixture: ComponentFixture<AddOpening>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AddOpening],
        }).compileComponents();

        fixture = TestBed.createComponent(AddOpening);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
