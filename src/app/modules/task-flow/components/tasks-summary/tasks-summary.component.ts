import { Component, Input, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { SummaryBox, TasksSummary } from 'src/app/core/models/task';
import { TaskService } from 'src/app/core/services/task.service';

@Component({
  selector: 'app-tasks-summary',
  templateUrl: './tasks-summary.component.html',
  styleUrls: ['./tasks-summary.component.scss'],
})
export class TasksSummaryComponent implements OnInit, OnDestroy {
  summary = this.taskService.summary$;
  summaryBoxes: SummaryBox[] = [];
  private subscription!: Subscription;

  isLoading$ = this.taskService.isLoading$;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.subscription = this.summary.subscribe((s) => {
      this.initBoxes(s);
    });
  }

  private initBoxes(s: TasksSummary): void {
    this.summaryBoxes = [
      {
        label: 'Total tasks',
        count: s.total,
        countColor: '#534ab7',
      },
      {
        label: 'Completed',
        count: s.completed,
        countColor: '#3b6d11',
      },
      {
        label: 'Pending',
        count: s.pending,
        countColor: '#854f0b',
      },
    ];
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
