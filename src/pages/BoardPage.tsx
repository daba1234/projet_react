import { Outlet, useParams } from 'react-router';
import { HttpError } from '../api/http';
import { Board } from '../components/Board';
import { useProject } from '../hooks/queries';
import { parseId } from '../lib/params';
import { NotFoundPage } from './NotFoundPage';

export function BoardPage() {
  const { projectId } = useParams();
  const id = parseId(projectId);

  // ":projectId" invalide ("abc", "0", "1.5"…) → page 404
  if (id === null) return <NotFoundPage />;

  return <ProjectView projectId={id} />;
}

function ProjectView({ projectId }: { projectId: number }) {
  const project = useProject(projectId);

  // Le projet n'existe pas côté API → page 404
  if (project.error instanceof HttpError && project.error.status === 404) {
    return <NotFoundPage />;
  }

  return (
    <>
      <Board projectId={projectId} projectName={project.data?.name} />
      {/* Emplacement du panneau de détail (route imbriquée tasks/:taskId) */}
      <Outlet />
    </>
  );
}