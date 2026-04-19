import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Task, TaskPayload, TasksSummary } from '../models/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  private isLoadingSubject = new BehaviorSubject<boolean>(false);

  tasks$ = this.tasksSubject.asObservable();
  isLoading$ = this.isLoadingSubject.asObservable();

  summary$: Observable<TasksSummary> = this.tasks$.pipe<TasksSummary>(
    map((tasks) => ({
      total: tasks.length,
      completed: tasks.filter((t) => t.isCompleted).length,
      pending: tasks.filter((t) => !t.isCompleted).length,
    })),
  );

  constructor(private http: HttpClient) {}

  getUserTasksApi(): Observable<any> {
    return this.http.get(environment.tasksApi);
  }

  addTaskApi(task: TaskPayload): Observable<any> {
    return this.http.post(environment.tasksApi, task);
  }

  toggleTaskApi(taskId: number): Observable<any> {
    return this.http.patch(environment.tasksApi + `${taskId}/toggle`, null);
  }

  updateTaskApi(taskId: number, updatedTask: TaskPayload): Observable<any> {
    return this.http.put(environment.tasksApi + taskId, updatedTask);
  }

  deleteTaskApi(taskId: number): Observable<any> {
    return this.http.delete(environment.tasksApi + taskId);
  }

  setIsLoading(value: boolean): void {
    this.isLoadingSubject.next(value);
  }

  setTasks(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
  }

  addTask(task: Task): void {
    const currentTasks = this.tasksSubject.getValue();
    this.tasksSubject.next([...currentTasks, task]);
  }

  updateTask(updatedTask: Task): void {
    const currentTasks = this.tasksSubject.getValue();

    const updatedTasks = currentTasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task,
    );

    this.tasksSubject.next(updatedTasks);
  }

  deleteTask(taskId: number): void {
    const currentTasks = this.tasksSubject.getValue();

    const updatedTasks = currentTasks.filter((task) => task.id !== taskId);

    this.tasksSubject.next(updatedTasks);
  }
}
