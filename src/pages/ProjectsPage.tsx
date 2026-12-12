import { Link } from 'react-router';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useMemberships } from '../hooks/queries';

// Provisoire : l'authentification arrive au J5 (on prendra alors l'utilisateur connecté).
const CURRENT_USER_ID = 1;

export function ProjectsPage() {
  useDocumentTitle('Mes projets · TaskFlow');
  const { data, loading, error, reload } = useMemberships(CURRENT_USER_ID);

  return (
    <main className="board-shell">
      <section className="page-intro">
        <div>
          <p className="eyebrow">VOTRE ESPACE DE TRAVAIL</p>
          <h1>Mes projets</h1>
          <p className="intro-copy">Choisissez un projet pour ouvrir son tableau.</p>
        </div>
      </section>

      {loading && <p className="state-text">Chargement des projets…</p>}

      {error && (
        <div className="state-card" role="alert">
          <p className="intro-copy">{error.message}</p>
          <button className="add-task-button state-action" type="button" onClick={reload}>
            Réessayer
          </button>
        </div>
      )}

      {data && data.length === 0 && <p className="state-text">Vous n’êtes membre d’aucun projet.</p>}

      {data && data.length > 0 && (
        <ul className="project-grid">
          {data.map((m) => (
            <li key={m.id}>
              <Link className="project-card" to={`/projects/${m.project.id}`}>
                <span className={`role-badge role-${m.role.toLowerCase()}`}>
                  {m.role === 'OWNER' ? 'Propriétaire' : 'Membre'}
                </span>
                <h2>{m.project.name}</h2>
                <p>{m.project.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}