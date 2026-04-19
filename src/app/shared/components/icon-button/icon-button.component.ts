import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-icon-button',
  templateUrl: './icon-button.component.html',
  styleUrls: ['./icon-button.component.scss'],
})
export class IconButtonComponent {
  @Input() btnStyle: 'primary' | 'danger' = 'primary';
  @Output() press = new EventEmitter<void>();

  onPress(): void {
    this.press.emit();
  }
}
