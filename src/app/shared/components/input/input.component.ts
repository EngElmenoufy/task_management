import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
})
export class InputComponent {
  @Input({ required: true }) id!: string;
  @Input() type: 'email' | 'password' | 'text' | 'date' | 'textarea' = 'text';
  @Input() placeholder: string = 'Enter the input';
  @Input({ required: true }) control!: FormControl;
  @Input() label: string = 'Input';
  @Input() minlength?: number;
}
