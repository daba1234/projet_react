// src/hooks/useTasks.ts
import { useCallback, useEffect, useState } from 'react';
import type { Task } from '../api/types';
import { listTasks } from '../api/taskApi';
import { isAbortError } from '../api/http';

type TasksState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; tasks: Task[] };

export function useTasks(projectId: number, q = '') {
  const [state, setState] = useState<TasksState>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });

    listTasks({ projectId, q, signal: controller.signal })
      .then((tasks) => setState({ status: 'success', tasks }))
      .catch((error: unknown) => {
        if (isAbortError(error)) return; // requête obsolète : on ignore
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : 'Erreur inconnue',
        });
      });

    return () => controller.abort(); // cleanup : annule la requête en cours
  }, [projectId, q, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  return { state, reload };
}