import type { Priority, Task, TaskStatus } from '../api/types';

export const STATUSES: readonly TaskStatus[] = ['TODO', 'DOING', 'DONE'];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: 'À faire',
  DOING: 'En cours',
  DONE: 'Terminé',
};

// Vérifie qu'une chaîne est un statut valide (évite un "as" dangereux)
export function isTaskStatus(value: string): value is TaskStatus {
  return (STATUSES as readonly string[]).includes(value);
}

// Date du jour au format "2026-11-20" (heure locale)
export function todayISO(): string {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

export function isOverdue(task: Task, today: string = todayISO()): boolean {
  return task.dueDate !== null && task.dueDate < today && task.status !== 'DONE';
}

// Recherche insensible à la casse
export function filterByTitle(tasks: Task[], query: string): Task[] {
  const q = query.trim().toLowerCase();
  if (q === '') return tasks;
  return tasks.filter((t) => t.title.toLowerCase().includes(q));
}

export interface TaskStatsData {
  total: number;
  done: number;
  progress: number; // pourcentage entier
  overdue: number;
}

export function computeStats(tasks: Task[]): TaskStatsData {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'DONE').length;
  const overdue = tasks.filter((t) => isOverdue(t)).length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, progress, overdue };
}

// Valeurs du formulaire (tout en chaînes, comme dans les <input>)
export interface TaskFormValues {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string; // "" si aucune échéance
}

export type TaskFormErrors = Partial<Record<'title' | 'dueDate', string>>;

export function validateTaskForm(
  values: TaskFormValues,
  today: string = todayISO(),
): TaskFormErrors {
  const errors: TaskFormErrors = {};
  if (values.title.trim().length < 3) {
    errors.title = 'Le titre doit contenir au moins 3 caractères.';
  }
  if (values.dueDate !== '' && values.dueDate < today) {
    errors.dueDate = "L'échéance ne peut pas être dans le passé.";
  }
  return errors;
}