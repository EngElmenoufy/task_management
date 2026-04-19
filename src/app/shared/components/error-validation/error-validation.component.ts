import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-error-validation',
  templateUrl: './error-validation.component.html',
  styleUrls: ['./error-validation.component.scss'],
})
export class ErrorValidationComponent {
  @Input({ required: true }) control!: FormControl;
  @Input() label: string = 'input';
  @Input() minlength?: number;

  getErrorMessage(): string | null {
    if (!this.control || !this.control.touched || !this.control.errors) {
      return null;
    }

    const errors = this.control.errors;

    if (errors['required']) {
      return `${this.label} is required.`;
    } else if (errors['email']) {
      return 'Please enter a valid email address (e.g. name@example.com).';
    } else if (errors['minlength']) {
      return `${this.label} must be at least ${errors['minlength'].requiredLength} characters long.`;
    } else if (errors['pattern']) {
      return 'Password must include uppercase, lowercase, number, and special character.';
    }

    return null;
  }
}
