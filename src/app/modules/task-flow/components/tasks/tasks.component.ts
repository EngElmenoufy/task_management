import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { FilterData } from 'src/app/core/models/filter-data';
import { Task } from 'src/app/core/models/task';
import { TaskService } from 'src/app/core/services/task.service';
import { TaskPopupService } from 'src/app/shared/components/task-popup/services/task-popup.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss'],
})
export class TasksComponent implements OnInit {
  filters!: FilterData[];
  currentFilter = 'all';
  filteredTasks: Task[] = [];
  allTasks: Task[] = [];

  isLoading$ = this.taskService.isLoading$;

  get emptyMessage(): string {
    let message = 'No tasks yet. Create your first one!';
    if (this.currentFilter === 'pending') {
      message = 'No pending tasks — nice work!';
    } else if (this.currentFilter === 'completed') {
      message = 'No completed tasks yet.';
    }

    return message;
  }

  constructor(
    private taskService: TaskService,
    private readonly taskPopupService: TaskPopupService,
  ) {}

  ngOnInit(): void {
    this.initFilters();
    this.setSubscription();
  }

  private setSubscription(): void {
    this.taskService.tasks$.subscribe((tasks) => {
      this.allTasks = tasks;
      this.onFilter(this.currentFilter);
    });
  }

  private initFilters(): void {
    this.filters = [
      {
        name: 'All',
        status: 'all',
      },
      {
        name: 'Pending',
        status: 'pending',
      },
      {
        name: 'Completed',
        status: 'completed',
      },
    ];
  }

  onFilter(status: string): void {
    this.currentFilter = status;

    this.filteredTasks = this.allTasks?.filter((task) =>
      status === 'completed'
        ? task.isCompleted
        : status === 'pending'
          ? !task.isCompleted
          : true,
    );
  }

  onOpenAddNewTaskPopup(): void {
    this.taskPopupService.setPopupFor('add');
    this.taskPopupService.setIsOpen(true);
  }
}
