import type { ReactNode } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { HttpError } from '../api/http';
import { PriorityBadge } from '../components/PriorityBadge';
import { useComments, useTask } from '../hooks/queries';
import { STATUS_LABELS } from '../lib/tasks';
import { parseId } from '../lib/params';

export function TaskDetailPanel() {
  const { taskId } = useParams();
  const id = parseId(taskId);
  if (id === null) return <PanelShell><p className="state-text">Tâche introuvable.</p></PanelShell>;
  return <TaskDetail taskId={id} />;
}

function PanelShell({ children }: { children: ReactNode }) {
  // ".." = route parente (le board) ; on conserve les filtres de l'URL
  const { search } = useLocation();
  return (
    <>
      <Link className="panel-backdrop" to={{ pathname: '..', search }} aria-label="Fermer le détail" />
      <aside className="detail-panel" aria-label="Détail de la tâche">
        <Link className="panel-close" to={{ pathname: '..', search }}>← Retour au tableau</Link>
        {children}
      </aside>
    </>
  );
}

function TaskDetail({ taskId }: { taskId: number }) {
  const task = useTask(taskId);
  const comments = useComments(taskId);

  const notFound = task.error instanceof HttpError && task.error.status === 404;

  return (
    <PanelShell>
      {task.loading && <p className="state-text">Chargement…</p>}

      {task.error && (
        <div role="alert">
          <p className="form-error">{notFound ? 'Tâche introuvable.' : task.error.message}</p>
          {!notFound && (
            <button className="add-task-button state-action" type="button" onClick={task.reload}>
              Réessayer
            </button>
          )}
        </div>
      )}

      {task.data && (
        <>
          <div className="detail-head">
            <h2>{task.data.title}</h2>
            <PriorityBadge priority={task.data.priority} />
          </div>
          <p className="detail-meta">
            {STATUS_LABELS[task.data.status]}
            {task.data.dueDate !== null &&
              ` · échéance le ${new Date(`${task.data.dueDate}T00:00:00`).toLocaleDateString('fr-FR')}`}
          </p>
          <p className="detail-description">{task.data.description || 'Aucune description.'}</p>

          <h3 className="detail-subtitle">Commentaires</h3>
          {comments.loading && <p className="state-text">Chargement des commentaires…</p>}
          {comments.error && (
            <div role="alert">
              <p className="form-error">{comments.error.message}</p>
              <button className="delete-button" type="button" onClick={comments.reload}>Réessayer</button>
            </div>
          )}
          {comments.data && comments.data.length === 0 && (
            <p className="empty-column">Aucun commentaire pour le moment</p>
          )}
          {comments.data && comments.data.length > 0 && (
            <ul className="comment-list">
              {comments.data.map((c) => (
                <li key={c.id} className="comment">
                  <p className="comment-author">{c.user.name}</p>
                  <p>{c.body}</p>
                  <time dateTime={c.createdAt}>
                    {new Date(c.createdAt).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </PanelShell>
  );
}