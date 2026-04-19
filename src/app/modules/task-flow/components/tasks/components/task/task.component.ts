import { TaskService } from 'src/app/core/services/task.service';
import { Component, Input, OnInit } from '@angular/core';
import { BaseResponse, Task, TaskResponse } from 'src/app/core/models/task';
import { ToastrService } from 'ngx-toastr';
import { Priority } from 'src/app/core/models/priority';
import { TaskPopupService } from 'src/app/shared/components/task-popup/services/task-popup.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.scss'],
})
export class TaskComponent {
  @Input({ required: true }) task!: Task;

  get priority(): string {
    return Priority[this.task.priority];
  }

  get dueDate(): string {
    const dueDate = this.task.dueDate;
    const date = dueDate ? new Date(dueDate) : new Date();
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: '2-digit',
    }).format(date);
  }

  constructor(
    private taskService: TaskService,
    private readonly taskPopupService: TaskPopupService,
    private toastr: ToastrService,
    private readonly spinner: NgxSpinnerService,
  ) {}

  get isCompleted(): boolean {
    return this.task.isCompleted;
  }

  onToggle(): void {
    this.spinner.show();

    this.taskService.toggleTaskApi(this.task.id).subscribe({
      next: (res: TaskResponse) => {
        this.taskService.updateTask(res.data);
        this.toastr.success(res.message);
        this.spinner.hide();
      },
      error: () => {
        this.spinner.hide();
      },
    });
  }

  onDelete(): void {
    this.spinner.show();

    this.taskService.deleteTaskApi(this.task.id).subscribe({
      next: (res: BaseResponse) => {
        this.toastr.success(res.message);
        this.taskService.deleteTask(this.task.id);
        this.spinner.hide();
      },
      error: () => {
        this.spinner.hide();
      },
    });
  }

  onOpenEditTaskPopup(): void {
    this.taskPopupService.setSelectedTask(this.task);
    this.taskPopupService.setPopupFor('edit');
    this.taskPopupService.setIsOpen(true);
  }
}
