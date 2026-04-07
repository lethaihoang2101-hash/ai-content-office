import { v4 as uuidv4 } from 'uuid';
import { Task, TaskState } from '../types/index.js';

// In-memory task store (replace with DB for production)
const tasks = new Map<string, Task>();

export function createTask(title: string): Task {
  const now = new Date().toISOString();
  const task: Task = {
    id: uuidv4(),
    title,
    state: 'created',
    createdAt: now,
    updatedAt: now,
  };
  tasks.set(task.id, task);
  return task;
}

export function getTask(id: string): Task | undefined {
  return tasks.get(id);
}

export function updateTask(id: string, updates: Partial<Task>): Task | null {
  const task = tasks.get(id);
  if (!task) return null;
  const updated: Task = { ...task, ...updates, updatedAt: new Date().toISOString() };
  tasks.set(id, updated);
  return updated;
}

export function updateTaskState(id: string, state: TaskState): Task | null {
  return updateTask(id, { state });
}

export function getAllTasks(): Task[] {
  return Array.from(tasks.values());
}
