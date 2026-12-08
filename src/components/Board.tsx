import { useState } from 'react';
import { createTask, deleteTask, updateTaskStatus } from '../api/taskApi';
import type { TaskStatus } from '../api/types';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTasks } from '../hooks/useTasks';
import { STATUSES, computeStats } from '../lib/tasks';
import type { TaskFormValues } from '../lib/tasks';
import { Column } from './Column';
import { TaskForm } from './TaskForm.tsx';
import { TaskStats } from './TaskStats';

// En J4, cet identifiant viendra de l'URL (useParams)
const PROJECT_ID = 1;

export function Board() {
  // 1. État local : seulement ce que l'utilisateur tape
  const [query, setQuery] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  // 2. La requête ne part que 300 ms après la dernière frappe
  const debouncedQuery = useDebounce(query, 300);

  // 3. État serveur : chargement, erreur ou succès
  const { state, reload } = useTasks(PROJECT_ID, debouncedQuery);

  // 4. Titre de l'onglet du navigateur
  useDocumentTitle(
    state.status === 'success' ? `TaskFlow · ${state.tasks.length} tâches` : 'TaskFlow',
  );

  // 5. Valeur DÉRIVÉE : calculée à chaque rendu, jamais stockée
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
        projectId: PROJECT_ID,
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
    return (
      <div className="task-board">
        {STATUSES.map((status) => (
          <Column
            key={status}
            status={status}
            tasks={state.tasks}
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
          <h1>Bonjour, l’équipe <span aria-hidden="true">✦</span></h1>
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
        <label className="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une tâche"
            aria-label="Rechercher une tâche par titre"
          />
          <kbd>⌘ K</kbd>
        </label>
      </div>

      {renderColumns()}
    </main>
  );
}
