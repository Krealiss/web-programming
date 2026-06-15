import { useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext.jsx';
import TaskItem from './TaskItem.jsx';

export default function TaskList({ filter = 'all' }) {
  const { tasks } = useTaskContext();

  // useMemo — не перераховуємо фільтр на кожен рендер батька
  const filtered = useMemo(() => {
    if (filter === 'active')    return tasks.filter(t => !t.completed);
    if (filter === 'completed') return tasks.filter(t =>  t.completed);
    return tasks;
  }, [tasks, filter]);

  // окремий useMemo — лічильник не залежить від filter
  const remaining = useMemo(
    () => tasks.filter(t => !t.completed).length,
    [tasks]
  );

  if (tasks.length === 0) {
    return <p className="empty">Завдань ще немає — додайте перше!</p>;
  }

  return (
    <div>
      <p className="task-count">
        Залишилось: <strong>{remaining}</strong> з {tasks.length}
      </p>

      <ul className="task-list">
        {/* key={task.id} — унікальний ключ, не індекс масиву */}
        {filtered.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="empty">У цій категорії завдань немає</p>
      )}
    </div>
  );
}
