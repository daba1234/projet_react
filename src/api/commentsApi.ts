import { http } from './http';
import type { CommentWithUser } from './types';

// Du plus ancien au plus récent, avec l'auteur
export function getComments(taskId: number, signal?: AbortSignal): Promise<CommentWithUser[]> {
  return http<CommentWithUser[]>(
    `/comments?taskId=${taskId}&_expand=user&_sort=createdAt&_order=asc`,
    { signal },
  );
}