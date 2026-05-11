import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  addTask(arg0: { title: any; description: any; priority: any; completed: boolean; }) {
    throw new Error('Method not implemented.');
  }
  private tasks: Task[] = [
    { id: 1, title: 'Aprender Ionic', description: 'Completar el Sprint 2', priority: 'alta', completed: false, createdAt: new Date() },
    { id: 2, title: 'Hacer ejercicio', description: '30 minutos de cardio', priority: 'media', completed: true, createdAt: new Date() },
    { id: 3, title: 'Leer libro', description: 'Clean Code - capítulo 3', priority: 'baja', completed: false, createdAt: new Date() },
  ];
  private nextId = 4;

  getTasks(): Task[] { return [...this.tasks]; }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  // Reto Bonus T01
  getTasksByPriority(priority: 'alta' | 'media' | 'baja'): Task[] {
    return this.tasks.filter(t => t.priority === priority);
  }

  toggleComplete(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}

export { Task };