import { http } from './http';
import type { MembershipWithProject, Project } from './types';

export function getUserMemberships(
  userId: number,
  signal?: AbortSignal,
): Promise<MembershipWithProject[]> {
  return http<MembershipWithProject[]>(`/memberships?userId=${userId}&_expand=project`, { signal });
}

export function getProject(id: number, signal?: AbortSignal): Promise<Project> {
  return http<Project>(`/projects/${id}`, { signal });
}