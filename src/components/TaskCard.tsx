
import type { Task, TaskStatus } from '../api/types';
import { isOverdue } from '../utils/isOverdue';
import { PriorityBadge } from './PriorityBadge';
import { isTaskStatus, STATUSES, STATUS_LABELS } from '../lib/tasks';
import { Link, useLocation } from 'react-router';    

interface TaskCardProps {
  task: Task;
  onChangeStatus: (id: number, status: TaskStatus) => void;
  onDeleteTask: (id: number) => void;
}

export function TaskCard({ task, onChangeStatus, onDeleteTask }: TaskCardProps) {
  const overdue = isOverdue(task);
  const { search } = useLocation(); 

  function handleDelete() {
    if (window.confirm(`Supprimer la tâche « ${task.title} » ?`)) {
      onDeleteTask(task.id);
    }
  }

  return (
    <article className="task-card">
      <div className="flex items-start justify-between gap-2">
       <h3>
  <Link className="task-title-link" to={{ pathname: `tasks/${task.id}`, search }}>
    {task.title}
  </Link>
</h3>
        <PriorityBadge priority={task.priority} />
      </div>
      {task.description && <p className="task-description">{task.description}</p>}
      {task.dueDate !== null && (
        <p className="task-due-date"><span aria-hidden="true">◷</span> {new Date(`${task.dueDate}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</p>
      )}
      {overdue && (
        <span className="overdue-badge">
          En retard
        </span>
      )}
      <div className="mt-3 flex items-center justify-between gap-2">
        <select
          className="status-select"
          value={task.status}
          aria-label={`Statut de ${task.title}`}
          onChange={(e) => {
            const value = e.target.value;
            if (isTaskStatus(value)) onChangeStatus(task.id, value);
          }}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>{STATUS_LABELS[status]}</option>
          ))}
        </select>
        <button
          className="delete-button"
          type="button"
          onClick={handleDelete}
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}