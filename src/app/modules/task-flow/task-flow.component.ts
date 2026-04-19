import { Component, inject, OnInit } from '@angular/core';
import {
  Task,
  TaskPayload,
  TasksResponse,
  TasksSummary,
} from 'src/app/core/models/task';
import { TaskService } from 'src/app/core/services/task.service';
import { TaskPopupService } from 'src/app/shared/components/task-popup/services/task-popup.service';

@Component({
  selector: 'app-task-flow',
  templateUrl: './task-flow.component.html',
  styleUrls: ['./task-flow.component.scss'],
})
export class TaskFlowComponent implements OnInit {
  private readonly taskService = inject(TaskService);
  private readonly taskPopupService = inject(TaskPopupService);

  tasks?: Task[];
  isOpenPopup$ = this.taskPopupService.isOpen$;

  ngOnInit(): void {
    this.getUserTasks();
  }

  private getUserTasks(): void {
    this.taskService.setIsLoading(true);

    this.taskService.getUserTasksApi().subscribe({
      next: (res: TasksResponse) => {
        this.taskService.setTasks(res.data);
        this.taskService.setIsLoading(false);
      },
      error: () => {
        this.taskService.setIsLoading(false);
      },
    });
  }
}
