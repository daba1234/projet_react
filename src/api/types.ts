export type TaskStatus = 'TODO' | 'DOING' | 'DONE';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type Role = 'OWNER' | 'MEMBER';

export interface Task {
  id: number;
  projectId: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assigneeId: number | null;
  dueDate: string | null; // "2026-11-15"
  createdAt: string;      // ISO 8601
}


export interface User {
  id: number;
  name: string;
  email: string; // pas de password : on ne l'affiche jamais
}

export interface Project {
  id: number;
  name: string;
  description: string;
  ownerId: number;
}

export interface Membership {
  id: number;
  projectId: number;
  userId: number;
  role: Role;
}

// _expand=project : json-server joint l'objet project
export interface MembershipWithProject extends Membership {
  project: Project;
}

export interface Comment {
  id: number;
  taskId: number;
  userId: number;
  body: string;
  createdAt: string;
}

// _expand=user : json-server joint l'auteur
export interface CommentWithUser extends Comment {
  user: User;
}