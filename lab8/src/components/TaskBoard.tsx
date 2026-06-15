import { useState, useMemo } from 'react';
import type { Task, Status } from '../types';
import { filterTasks } from '../utils/taskUtils';
import List      from './List';
import TaskCard  from './TaskCard';
import TaskForm  from './TaskForm';
import SearchBar from './SearchBar';

// Task 3: початкові дані — демонструють обидва типи
const INITIAL_TASKS: Task[] = [
  { id: '1', type: 'bug',     title: 'Login page crashes on Safari',   status: 'todo',        severity: 'critical'               },
  { id: '2', type: 'feature', title: 'Dark mode support',              status: 'in-progress', priority: 2, expectedRelease: 'v2.1' },
  { id: '3', type: 'bug',     title: 'Typo in footer text',            status: 'done',        severity: 'low'                    },
  { id: '4', type: 'feature', title: 'Export to PDF',                  status: 'todo',        priority: 1                        },
  { id: '5', type: 'bug',     title: 'API timeout on slow networks',   status: 'in-progress', severity: 'high'                   },
];

export default function TaskBoard() {
  // Task 3: useState<Task[]> — масив discriminated union
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [query, setQuery] = useState('');

  // Task 5: filterTasks повертає Task[], useMemo щоб не рахувати кожен рендер
  const filtered = useMemo(() => filterTasks(tasks, query), [tasks, query]);

  const handleAdd = (task: Task) => {
    setTasks(prev => [task, ...prev]);
  };

  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleStatusChange = (id: string, status: Status) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, status } : t)
    );
  };

  return (
    <div className="board">
      <header className="board__header">
        <h1 className="board__title">Task Dashboard</h1>
        <SearchBar value={query} onChange={setQuery} />
      </header>

      <aside className="board__sidebar">
        <h2 className="sidebar__title">New Task</h2>
        <TaskForm onAdd={handleAdd} />
      </aside>

      <main className="board__main">
        <p className="board__count">
          {filtered.length} of {tasks.length} tasks
        </p>

        {/* Task 3: List<Task> — generic з явним type argument */}
        <List<Task>
          items={filtered}
          emptyMessage="No tasks match your search"
          renderItem={task => (
            <TaskCard
              task={task}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          )}
        />
      </main>
    </div>
  );
}
