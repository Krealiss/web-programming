import type { ChangeEvent, ReactNode } from 'react';
import type { Task, Status } from '../types';
import { isHighPriorityBug } from '../utils/taskUtils';

interface TaskCardProps {
  task:           Task;
  onDelete:       (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
}

const STATUS_OPTIONS: Status[] = ['todo', 'in-progress', 'done'];

// Task 2: switch звужує тип — у гілці 'bug' task.severity доступна,
// у гілці 'feature' — task.priority і task.expectedRelease.
// Спроба звернутись до severity у гілці 'feature' = помилка компілятора.
export default function TaskCard({ task, onDelete, onStatusChange }: TaskCardProps) {
  const isHot = isHighPriorityBug(task); // type guard — підсвічуємо критичні баги

  const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onStatusChange(task.id, e.target.value as Status);
  };

  let details: ReactNode;
  switch (task.type) {
    case 'bug':
      details = (
        <span className={`badge badge--severity badge--${task.severity}`}>
          {task.severity}
        </span>
      );
      break;
    case 'feature':
      details = (
        <span className="badge badge--priority">
          P{task.priority}
          {task.expectedRelease && ` · ${task.expectedRelease}`}
        </span>
      );
      break;
  }

  return (
    <div className={`task-card task-card--${task.type}${isHot ? ' task-card--hot' : ''}`}>
      {isHot && <div className="hot-label">🔥 Critical bug</div>}

      <div className="task-card__top">
        <span className={`type-badge type-badge--${task.type}`}>
          {task.type === 'bug' ? '🐛 Bug' : '✨ Feature'}
        </span>
        <div className="task-card__controls">
          <select
            value={task.status}
            onChange={handleStatusChange}
            className={`status-select status-select--${task.status}`}
          >
            {STATUS_OPTIONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button
            className="btn-delete"
            onClick={() => onDelete(task.id)}
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>

      <p className="task-card__title">{task.title}</p>
      <div className="task-card__meta">{details}</div>
    </div>
  );
}
