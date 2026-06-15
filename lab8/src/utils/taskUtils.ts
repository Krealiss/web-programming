import type { Task, Bug } from '../types';

// Task 5: фільтрація по назві
export function filterTasks(tasks: Task[], query: string): Task[] {
  if (!query.trim()) return tasks;
  const q = query.toLowerCase();
  return tasks.filter(t => t.title.toLowerCase().includes(q));
}

// Task 5: Type Guard
// "task is Bug" звужує тип у місці виклику — після if (isHighPriorityBug(t)) {...}
// TypeScript знає що всередині блоку t — це Bug
export function isHighPriorityBug(task: Task): task is Bug {
  return task.type === 'bug' && task.severity === 'critical';
}
