import { Link, isRouteErrorResponse, useRouteError } from 'react-router';

export function ErrorPage() {
  const error = useRouteError(); // type unknown : on vérifie avant d'utiliser (pas de any)
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Erreur inconnue';

  return (
    <main className="board-shell">
      <div className="state-card">
        <p className="eyebrow">UNE ERREUR EST SURVENUE</p>
        <h1>Quelque chose s’est mal passé</h1>
        <p className="intro-copy">{message}</p>
        <Link className="add-task-button state-action" to="/projects">Retour aux projets</Link>
      </div>
    </main>
  );
}