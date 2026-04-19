import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FilterData } from 'src/app/core/models/filter-data';

@Component({
  selector: 'app-filter-btn',
  templateUrl: './filter-btn.component.html',
  styleUrls: ['./filter-btn.component.scss'],
})
export class FilterBtnComponent {
  @Input({ required: true }) btnData!: FilterData;
  @Input() isActive: boolean = false;
  @Output() filter = new EventEmitter();

  onFilter(): void {
    this.filter.emit();
  }
}
