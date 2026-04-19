import { Component, Input } from '@angular/core';
import { SummaryBox } from 'src/app/core/models/task';

@Component({
  selector: 'app-summary-box',
  templateUrl: './summary-box.component.html',
  styleUrls: ['./summary-box.component.scss'],
})
export class SummaryBoxComponent {
  @Input({ required: true }) box!: SummaryBox;
  @Input() countColor: string = '#000';
}
