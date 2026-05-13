import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;
  private STORAGE_KEY = 'taskmate_tasks';
  private NEXT_ID_KEY = 'taskmate_nextId';

  constructor() {
    this.loadFromStorage();
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks));
    localStorage.setItem(this.NEXT_ID_KEY, String(this.nextId));
  }

  private loadFromStorage(): void {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    const savedId = localStorage.getItem(this.NEXT_ID_KEY);

    if (saved) {
      this.tasks = JSON.parse(saved).map((t: any) => ({
        ...t,
        createdAt: new Date(t.createdAt)
      }));
    }

    if (savedId) {
      this.nextId = parseInt(savedId, 10) || this.nextId;
    }
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    return {
      total,
      completed,
      pending: total - completed
    };
  }

  getTasksByPriority(priority: string): Task[] {
    return this.tasks.filter(t => t.priority === priority && !t.completed);
  }

  addTask(data: Omit<Task, 'id' | 'createdAt'>): Task {
    const newTask: Task = {
      ...data,
      id: this.nextId++,
      completed: false,
      createdAt: new Date()
    };
    this.tasks.push(newTask);
    this.saveToStorage();
    return newTask;
  }

  updateTask(updatedTask: Task) {
    const index = this.tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
      this.tasks[index] = { ...updatedTask };
      this.saveToStorage();
    }
  }

  toggleComplete(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveToStorage();
    }
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveToStorage();
  }

  clearAll() {
    this.tasks = [];
    this.nextId = 1;
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.NEXT_ID_KEY);
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }
}