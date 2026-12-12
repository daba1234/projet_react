import type { Task, TaskStatus } from './types';
import { http } from './http';

export type NewTask = Omit<Task, 'id'>;

interface ListParams {
  projectId: number;
  q?: string;
  signal?: AbortSignal;
}

export function listTasks({ projectId, q, signal }: ListParams): Promise<Task[]> {
  const params = new URLSearchParams({
    projectId: String(projectId),
    _sort: 'createdAt',
    _order: 'desc',
  });
  if (q) params.set('q', q);
  return http<Task[]>(`/tasks?${params.toString()}`, { signal });
}

export function createTask(task: NewTask): Promise<Task> {
  return http<Task>('/tasks', { method: 'POST', body: JSON.stringify(task) });
}

export function updateTaskStatus(id: number, status: TaskStatus): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
}

export function deleteTask(id: number): Promise<void> {
  return http<void>(`/tasks/${id}`, { method: 'DELETE' });
}

export function getTask(id: number, signal?: AbortSignal): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { signal });
}