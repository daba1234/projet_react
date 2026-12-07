import { useState } from 'react';
import { mockTasks } from '../data/mockTasks';
import type { Task, TaskStatus } from '../api/types';
import { STATUSES, computeStats, filterByTitle } from '../lib/tasks';
import type { TaskFormValues } from '../lib/tasks';
import { Column } from './Column';
import { TaskForm } from './TaskForm.tsx';
import { TaskStats } from './TaskStats';

export function Board() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [query, setQuery] = useState('');

  // Valeurs DÉRIVÉES : calculées à chaque rendu, jamais stockées
  const visibleTasks = filterByTitle(tasks, query);
  const stats = computeStats(tasks);

  function handleAddTask(values: TaskFormValues) {
    const newTask: Task = {
      id: Math.max(0, ...tasks.map((t) => t.id)) + 1,
      projectId: 1,
      title: values.title.trim(),
      description: values.description.trim(),
      status: 'TODO',
      priority: values.priority,
      assigneeId: null,
      dueDate: values.dueDate === '' ? null : values.dueDate,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function handleChangeStatus(id: number, status: TaskStatus) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function handleDeleteTask(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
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
      <TaskStats stats={stats} />
      <TaskForm onAddTask={handleAddTask} />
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
    </main>
  );
}