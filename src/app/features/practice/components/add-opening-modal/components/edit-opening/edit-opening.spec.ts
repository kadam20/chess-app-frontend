import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditOpening } from './edit-opening';

describe('EditOpening', () => {
    let component: EditOpening;
    let fixture: ComponentFixture<EditOpening>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [EditOpening],
        }).compileComponents();

        fixture = TestBed.createComponent(EditOpening);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
