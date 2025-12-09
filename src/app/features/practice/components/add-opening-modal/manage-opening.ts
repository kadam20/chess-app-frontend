import { Component, inject, model } from '@angular/core';
import { SelectButton } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { AddOpening } from './components/add-opening/add-opening';
import { EditOpening } from './components/edit-opening/edit-opening';
import { DynamicDialogConfig } from 'primeng/dynamicdialog';

enum PageOptions {
    EDIT = 'edit',
    ADD = 'add',
}

@Component({
    selector: 'app-add-opening-modal',
    imports: [SelectButton, FormsModule, AddOpening, EditOpening],
    templateUrl: './manage-opening.html',
    styleUrl: './manage-opening.scss',
})
export class AddOpeningModal {
    private readonly _config = inject(DynamicDialogConfig).data;
    readonly openings = this._config.openings;
    readonly pageOptionsEnum = PageOptions;
    readonly selectedPage = model<string>(PageOptions.ADD);

    readonly pageOptions: { label: string; value: string }[] = [
        { label: 'Add new Opening', value: PageOptions.ADD },
        { label: 'Edit Openings', value: PageOptions.EDIT },
    ];

    reloadOpenings() {
        this._config.reloadOpenings();
    }
}
