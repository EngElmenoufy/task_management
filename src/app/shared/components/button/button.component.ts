import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() btnStyle: 'primary' | 'secondary' | 'danger' = 'primary';
  @Input() type: 'button' | 'submit' = 'submit';
  @Input() isLoading: boolean = false;
  @Input() text?: string;
  @Input() otherClasses: string = '';
  @Output() press = new EventEmitter<void>();

  onPress(): void {
    this.press.emit();
  }
}
