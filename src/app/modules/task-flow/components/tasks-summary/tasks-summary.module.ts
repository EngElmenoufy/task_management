import { NgModule } from '@angular/core';
import { SummaryBoxComponent } from './components/summary-box/summary-box.component';
import { TasksSummaryComponent } from './tasks-summary.component';
import { CommonModule } from '@angular/common';
import { SummaryBoxLoadingComponent } from './components/summary-box-loading/summary-box-loading.component';

@NgModule({
  declarations: [TasksSummaryComponent, SummaryBoxComponent, SummaryBoxLoadingComponent],
  imports: [CommonModule],
  exports: [TasksSummaryComponent],
})
export class TasksSummaryModule {}
