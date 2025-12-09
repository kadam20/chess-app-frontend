import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from 'primeng/button';
import { FloatLabel } from 'primeng/floatlabel';
import { InputText } from 'primeng/inputtext';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { Textarea } from 'primeng/textarea';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
    selector: 'app-add-opening',
    imports: [FloatLabel, ToggleSwitch, Button, ReactiveFormsModule, InputText, Textarea],
    templateUrl: './add-opening.html',
    styleUrl: './add-opening.scss',
})
export class AddOpening {
    private readonly _dialogRef = inject(DynamicDialogRef);

    readonly openingForm = new FormGroup({
        name: new FormControl('', [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(15),
            Validators.pattern(/^(?! )(?!.* $)[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű0-9, \-&'.''():–]+$/),
        ]),
        ecoCode: new FormControl('', [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(3),
            Validators.pattern(/[A-E][0-9]{2}$/),
        ]),
        moves: new FormControl('', [Validators.required, Validators.minLength(3)]),
        description: new FormControl('', [Validators.required, Validators.minLength(3)]),
        isForWhite: new FormControl(true, Validators.required),
    });

    onSave() {
        if (this.openingForm.invalid) {
            this.openingForm.markAllAsTouched();
            return;
        }

        this._dialogRef.close({
            formData: this.openingForm.getRawValue(),
        });
    }

    onCancel() {
        this._dialogRef.close();
    }
}
