import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { Task, TaskResponse } from 'src/app/core/models/task';
import { TaskPopupService } from './services/task-popup.service';
import { SelectOption } from 'src/app/core/models/select-option';
import { Priority } from 'src/app/core/models/priority';
import { TaskService } from 'src/app/core/services/task.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-task-popup',
  templateUrl: './task-popup.component.html',
  styleUrls: ['./task-popup.component.scss'],
})
export class TaskPopupComponent implements OnInit, OnDestroy {
  selectedTask$ = this.taskPopupService.selectedTask$;
  popupFor$ = this.taskPopupService.popupFor$;
  private sub = new Subscription();

  isLoading: boolean = false;
  selectedTask: Task | null = null;
  popupFor: 'add' | 'edit' = 'add';
  taskForm!: FormGroup;
  priorityOptions!: SelectOption[];

  get titleControl(): FormControl {
    return this.taskForm.get('title') as FormControl;
  }

  get descriptionControl(): FormControl {
    return this.taskForm.get('description') as FormControl;
  }

  get dueDateControl(): FormControl {
    return this.taskForm.get('dueDate') as FormControl;
  }

  get priorityControl(): FormControl {
    return this.taskForm.get('priority') as FormControl;
  }

  constructor(
    private readonly taskPopupService: TaskPopupService,
    private readonly taskService: TaskService,
    private readonly fb: FormBuilder,
    private readonly toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.setSubscriptions();
    this.initTaskForm();
    this.initPriorityOptions();
  }

  private initTaskForm(): void {
    this.taskForm = this.fb.group({
      title: [
        this.selectedTask?.title,
        [Validators.required, Validators.minLength(3)],
      ],
      description: [this.selectedTask?.description, [Validators.minLength(10)]],
      dueDate: [this.seperateDueDate(this.selectedTask?.dueDate)],
      priority: [
        this.selectedTask?.priority ?? Priority.Low,
        [Validators.required],
      ],
    });
  }

  private initPriorityOptions(): void {
    this.priorityOptions = [
      {
        label: Priority[0],
        value: Priority.Low,
      },
      {
        label: Priority[1],
        value: Priority.Medium,
      },
      {
        label: Priority[2],
        value: Priority.High,
      },
    ];
  }

  setSubscriptions(): void {
    const subSelectedTask = this.selectedTask$.subscribe({
      next: (res: Task | null) => {
        this.selectedTask = res;
      },
    });

    const subPopupFor = this.popupFor$.subscribe({
      next: (res: 'add' | 'edit') => {
        this.popupFor = res;
      },
    });

    this.sub.add(subSelectedTask);
    this.sub.add(subPopupFor);
  }

  private seperateDueDate(dueDate: string | undefined): string | null {
    if (dueDate === undefined) return null;

    const timeIndex = dueDate.indexOf('T');
    const date = dueDate.slice(0, timeIndex);

    console.log(date);
    return date;
  }

  onSubmit(): void {
    if (this.popupFor === 'add') {
      this.addTask();
    } else {
      this.updateTask();
    }
  }

  private addTask(): void {
    this.taskForm.markAllAsTouched();
    if (this.taskForm.invalid) return;

    this.isLoading = true;
    this.taskService.addTaskApi(this.taskForm.value).subscribe({
      next: (res: TaskResponse) => {
        this.isLoading = false;
        this.taskService.addTask(res.data);
        this.toastr.success(res.message);
        this.resetPopupValues();
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  private updateTask(): void {
    this.taskForm.markAllAsTouched();
    if (this.taskForm.invalid || this.selectedTask === null) return;

    this.isLoading = true;
    this.taskService
      .updateTaskApi(this.selectedTask!.id, this.taskForm.value)
      .subscribe({
        next: (res: TaskResponse) => {
          this.isLoading = false;
          this.taskService.updateTask(res.data);
          this.toastr.success(res.message);
          this.resetPopupValues();
        },
        error: () => {
          this.isLoading = false;
        },
      });
  }

  onClose(event?: Event): void {
    if (event) {
      const el = event?.target as HTMLElement;
      const isOverlay = el.classList.contains('overlay');

      if (!isOverlay) {
        return;
      }
    }

    this.resetPopupValues();
  }

  private resetPopupValues(): void {
    this.taskPopupService.setIsOpen(false);
    this.taskPopupService.setSelectedTask(null);
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
