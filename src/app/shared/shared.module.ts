import { NgModule } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { ButtonComponent } from './components/button/button.component';
import { InputComponent } from './components/input/input.component';
import { ErrorValidationComponent } from './components/error-validation/error-validation.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FilterBtnComponent } from './components/filter-btn/filter-btn.component';
import { IconButtonComponent } from './components/icon-button/icon-button.component';
import { TaskPopupComponent } from './components/task-popup/task-popup.component';
import { SelectComponent } from './components/select/select.component';

@NgModule({
  declarations: [
    ButtonComponent,
    InputComponent,
    ErrorValidationComponent,
    FilterBtnComponent,
    IconButtonComponent,
    TaskPopupComponent,
    SelectComponent,
  ],
  imports: [CommonModule, ReactiveFormsModule],
  exports: [
    ButtonComponent,
    InputComponent,
    ErrorValidationComponent,
    FilterBtnComponent,
    IconButtonComponent,
    TaskPopupComponent,
    SelectComponent,
  ],
})
export class SharedModule {}
