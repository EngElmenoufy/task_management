import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from 'src/app/core/models/task';

@Injectable({
  providedIn: 'root',
})
export class TaskPopupService {
  private isOpenSubject = new BehaviorSubject<boolean>(false);
  private selectedTaskSubject = new BehaviorSubject<Task | null>(null);
  private popupForSubject = new BehaviorSubject<'add' | 'edit'>('add');

  isOpen$ = this.isOpenSubject.asObservable();
  selectedTask$ = this.selectedTaskSubject.asObservable();
  popupFor$ = this.popupForSubject.asObservable();

  setIsOpen(value: boolean): void {
    this.isOpenSubject.next(value);
  }

  setSelectedTask(task: Task | null): void {
    this.selectedTaskSubject.next(task);
  }

  setPopupFor(value: 'add' | 'edit'): void {
    this.popupForSubject.next(value);
  }
}
