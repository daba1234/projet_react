import type { TaskStatsData } from '../lib/tasks';

interface TaskStatsProps {
  stats: TaskStatsData;
}

export function TaskStats({ stats }: TaskStatsProps) {
  return (
    <section aria-label="Statistiques" className="stats-grid">
      <article className="stat-card">
        <span className="stat-icon stat-icon-violet" aria-hidden="true">▤</span>
        <div><p>Tâches au total</p><strong>{stats.total}</strong></div>
        <span className="stat-note">dans le projet</span>
      </article>
      <article className="stat-card">
        <span className="stat-icon stat-icon-green" aria-hidden="true">✓</span>
        <div><p>Tâches terminées</p><strong>{stats.done}</strong></div>
        <span className="stat-note">sur {stats.total}</span>
      </article>
      <article className="stat-card">
        <span className="stat-icon stat-icon-blue" aria-hidden="true">↗</span>
        <div><p>Avancement</p><strong>{stats.progress}<small>%</small></strong></div>
        <span className="stat-note">du projet</span>
      </article>
      <article className="stat-card">
        <span className="stat-icon stat-icon-rose" aria-hidden="true">!</span>
        <div><p>En retard</p><strong>{stats.overdue}</strong></div>
        <span className="stat-note">à traiter</span>
      </article>
    </section>
  );
}