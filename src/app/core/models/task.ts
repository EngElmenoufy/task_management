import { Priority } from './priority';

export interface TaskPayload {
  title: string;
  description: string;
  priority: Priority;
  dueDate: Date;
}

export interface TasksResponse {
  statusCode: number;
  data: Task[];
}

export interface TasksSummary {
  total: number;
  completed: number;
  pending: number;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  priority: Priority;
  dueDate?: string;
  userId: number;
}

export interface SummaryBox {
  label: string;
  count: number;
  countColor: string;
}

export interface TaskResponse extends BaseResponse {
  data: Task;
}

export interface BaseResponse {
  statusCode: number;
  message: string;
}
