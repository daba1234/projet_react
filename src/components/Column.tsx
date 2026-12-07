import type { Task, TaskStatus } from '../api/types';
import { STATUS_LABELS } from '../lib/tasks';
import { TaskCard } from './TaskCard';

interface ColumnProps {
  status: TaskStatus;
  tasks: Task[]; // toutes les tâches visibles, la colonne filtre
  onChangeStatus: (id: number, status: TaskStatus) => void;
  onDeleteTask: (id: number) => void;
}

export function Column({ status, tasks, onChangeStatus, onDeleteTask }: ColumnProps) {
  const columnTasks = tasks.filter((t) => t.status === status);
  return (
    <section className={`board-column column-${status.toLowerCase()}`}>
      <header className="column-heading">
        <div className="column-title"><span className="column-dot" />{STATUS_LABELS[status]}</div>
        <span className="column-count">{columnTasks.length}</span>
      </header>
      {columnTasks.length === 0 ? (
        <p className="empty-column">Aucune tâche pour le moment</p>
      ) : (
        <div className="column-tasks">
          {columnTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onChangeStatus={onChangeStatus}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      )}
    </section>
  );
}