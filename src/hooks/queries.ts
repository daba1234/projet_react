import { useCallback } from 'react';
import { getComments } from '../api/commentsApi';
import { getProject, getUserMemberships } from '../api/projetsApi';
import { getTask } from '../api/taskApi';
import { useFetch } from './useFetch';

export function useMemberships(userId: number) {
  const fetcher = useCallback((signal: AbortSignal) => getUserMemberships(userId, signal), [userId]);
  return useFetch(fetcher);
}

export function useProject(projectId: number) {
  const fetcher = useCallback((signal: AbortSignal) => getProject(projectId, signal), [projectId]);
  return useFetch(fetcher);
}

export function useTask(taskId: number) {
  const fetcher = useCallback((signal: AbortSignal) => getTask(taskId, signal), [taskId]);
  return useFetch(fetcher);
}

export function useComments(taskId: number) {
  const fetcher = useCallback((signal: AbortSignal) => getComments(taskId, signal), [taskId]);
  return useFetch(fetcher);
}