export type Priority = 'alta' | 'media' | 'baja';

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  createdAt: Date;
}