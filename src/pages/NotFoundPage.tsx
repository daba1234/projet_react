import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <main className="board-shell">
      <div className="state-card">
        <p className="eyebrow">ERREUR 404</p>
        <h1>Page introuvable</h1>
        <p className="intro-copy">Cette page n’existe pas ou a été déplacée.</p>
        <Link className="add-task-button state-action" to="/projects">Retour aux projets</Link>
      </div>
    </main>
  );
}