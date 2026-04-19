import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SelectOption } from 'src/app/core/models/select-option';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
})
export class SelectComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) control!: FormControl;
  @Input({ required: true }) options!: SelectOption[];
  @Input() label: string = 'Input';

  onSelect(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    this.control.setValue(Number(value));
  }
}
