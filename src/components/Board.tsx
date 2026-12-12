import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { createTask, deleteTask, updateTaskStatus } from '../api/taskApi';
import type { TaskStatus } from '../api/types';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTasks } from '../hooks/useTasks';
import { STATUSES, STATUS_LABELS, computeStats, isTaskStatus } from '../lib/tasks';
import type { TaskFormValues } from '../lib/tasks';
import { Column } from './Column';
import { TaskForm } from './TaskForm.tsx';
import { TaskStats } from './TaskStats';

interface BoardProps {
  projectId: number;
  projectName?: string;
}

export function Board({ projectId, projectName }: BoardProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const rawStatus = searchParams.get('status') ?? '';
  const statusFilter: TaskStatus | null = isTaskStatus(rawStatus) ? rawStatus : null;

  function setParam(key: 'status' | 'q', value: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === '') next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: key === 'q' },
    );
  }

  const [actionError, setActionError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 300);

  const { state, reload } = useTasks(projectId, debouncedQuery);

  useDocumentTitle(
    state.status === 'success' ? `TaskFlow · ${state.tasks.length} tâches` : 'TaskFlow',
  );

  const stats = state.status === 'success' ? computeStats(state.tasks) : null;

  // Exécute une action sur l'API, puis recharge la liste.
  // Si l'API échoue, on affiche un message au lieu de planter.
  async function runAction(action: () => Promise<unknown>) {
    setActionError(null);
    try {
      await action();
      reload();
    } catch (error: unknown) {
      setActionError(error instanceof Error ? error.message : 'Action impossible');
    }
  }

  function handleAddTask(values: TaskFormValues) {
    void runAction(() =>
      createTask({
        projectId,
        title: values.title.trim(),
        description: values.description.trim(),
        status: 'TODO',
        priority: values.priority,
        assigneeId: null,
        dueDate: values.dueDate === '' ? null : values.dueDate,
        createdAt: new Date().toISOString(),
      }),
    );
  }

  function handleChangeStatus(id: number, status: TaskStatus) {
    void runAction(() => updateTaskStatus(id, status));
  }

  function handleDeleteTask(id: number) {
    void runAction(() => deleteTask(id));
  }

  // Zone des colonnes : dépend de l'état de la requête
  function renderColumns() {
    if (state.status === 'loading') {
      return <p role="status">Chargement des tâches…</p>;
    }
    if (state.status === 'error') {
      return (
        <div role="alert">
          <p>{state.message}</p>
          <button type="button" onClick={reload}>
            Réessayer
          </button>
        </div>
      );
    }
    const visibleTasks = state.tasks.filter(
      (task) => statusFilter === null || task.status === statusFilter,
    );

    return (
      <div className="task-board">
        {STATUSES.map((status) => (
          <Column
            key={status}
            status={status}
            tasks={visibleTasks}
            onChangeStatus={handleChangeStatus}
            onDeleteTask={handleDeleteTask}
          />
        ))}
      </div>
    );
  }

  return (
    <main id="top" className="board-shell">
      <section className="page-intro">
        <div>
          <p className="eyebrow">VOTRE ESPACE DE TRAVAIL</p>
          <h1>{projectName ?? 'Bonjour, l’équipe'} <span aria-hidden="true">✦</span></h1>
          <p className="intro-copy">Gardez le cap et faites avancer vos projets, une tâche à la fois.</p>
        </div>
        <div className="today-chip">
          <span className="today-indicator" /> Tableau de bord
        </div>
      </section>

      {stats && <TaskStats stats={stats} />}

      <TaskForm onAddTask={handleAddTask} />

      {actionError && (
        <p className="form-error" role="alert">
          {actionError}
        </p>
      )}

      <div className="board-toolbar">
        <div>
          <h2>Tableau des tâches</h2>
          <p>Organisez le travail de votre équipe</p>
        </div>
        <div className="toolbar-filters">
          <select
            className="status-select filter-select"
            value={statusFilter ?? ''}
            onChange={(e) => setParam('status', e.target.value)}
            aria-label="Filtrer par statut"
          >
            <option value="">Tous les statuts</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>{STATUS_LABELS[status]}</option>
            ))}
          </select>

          <label className="search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder="Rechercher une tâche"
              aria-label="Rechercher une tâche par titre"
            />
            <kbd>⌘ K</kbd>
          </label>
        </div>
      </div>

      {renderColumns()}
    </main>
  );
}
