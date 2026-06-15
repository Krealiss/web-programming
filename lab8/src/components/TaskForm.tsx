import { useState, useRef, useEffect } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { Task, Status, Severity } from '../types';

interface TaskFormProps {
  onAdd: (task: Task) => void;
}

// Task 4: всі onChange/onSubmit обробники строго типізовані — no any
export default function TaskForm({ onAdd }: TaskFormProps) {
  const [taskType, setTaskType] = useState<'bug' | 'feature'>('bug');
  const [title,    setTitle]    = useState('');
  const [severity, setSeverity] = useState<Severity>('low');
  const [priority, setPriority] = useState(1);
  const [release,  setRelease]  = useState('');

  // Task 4 — useRef<HTMLInputElement>(null): null тому що DOM ще не змонтований
  const titleRef = useRef<HTMLInputElement>(null);

  // фокус при перемиканні типу задачі; ?. — безпечний доступ якщо ref ще null
  useEffect(() => {
    titleRef.current?.focus();
  }, [taskType]);

  const handleTitleChange    = (e: ChangeEvent<HTMLInputElement>)  => setTitle(e.target.value);
  const handleSeverityChange = (e: ChangeEvent<HTMLSelectElement>) => setSeverity(e.target.value as Severity);
  const handlePriorityChange = (e: ChangeEvent<HTMLInputElement>)  => setPriority(Number(e.target.value));
  const handleReleaseChange  = (e: ChangeEvent<HTMLInputElement>)  => setRelease(e.target.value);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const base = {
      id:     String(Date.now()),
      title:  trimmed,
      status: 'todo' as Status,
    };

    // discriminated union — TypeScript перевіряє що bug має severity, feature має priority
    const task: Task = taskType === 'bug'
      ? { ...base, type: 'bug', severity }
      : { ...base, type: 'feature', priority, expectedRelease: release || undefined };

    onAdd(task);
    setTitle('');
    setRelease('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="task-form__toggle">
        <button
          type="button"
          className={`toggle-btn${taskType === 'bug' ? ' active' : ''}`}
          onClick={() => setTaskType('bug')}
        >
          🐛 Bug
        </button>
        <button
          type="button"
          className={`toggle-btn${taskType === 'feature' ? ' active' : ''}`}
          onClick={() => setTaskType('feature')}
        >
          ✨ Feature
        </button>
      </div>

      <input
        ref={titleRef}
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Task title..."
        className="form-input"
        required
      />

      {taskType === 'bug' ? (
        <select value={severity} onChange={handleSeverityChange} className="form-select">
          <option value="low">Low</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      ) : (
        <>
          <input
            type="number"
            value={priority}
            min={1}
            max={10}
            onChange={handlePriorityChange}
            className="form-input"
            placeholder="Priority (1–10)"
          />
          <input
            type="text"
            value={release}
            onChange={handleReleaseChange}
            className="form-input"
            placeholder="Expected release (e.g. v2.1)"
          />
        </>
      )}

      <button type="submit" className="form-submit">Add Task</button>
    </form>
  );
}
