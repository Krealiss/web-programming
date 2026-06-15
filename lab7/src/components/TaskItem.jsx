import { useState, useRef, useCallback, useEffect } from 'react';
import { useTaskContext } from '../context/TaskContext.jsx';

// деструктуризація пропсів + default value для task
export default function TaskItem({ task = {} }) {
  const { toggleTask, editTask, deleteTask } = useTaskContext();
  const { id, text = '', completed = false } = task;

  const [editing, setEditing] = useState(false);
  const [draft, setDraft]     = useState(text);
  const editRef = useRef(null);

  // фокус на поле редагування при переході в режим edit
  useEffect(() => {
    if (editing) editRef.current?.focus();
  }, [editing]);

  const handleToggle = useCallback(() => toggleTask(id), [id, toggleTask]);
  const handleDelete = useCallback(() => deleteTask(id), [id, deleteTask]);

  const handleEdit = useCallback(() => {
    setDraft(text);
    setEditing(true);
  }, [text]);

  const handleSave = useCallback(() => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== text) editTask(id, trimmed);
    setEditing(false);
  }, [draft, text, id, editTask]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter')  handleSave();
    if (e.key === 'Escape') setEditing(false); // скасувати без збереження
  }, [handleSave]);

  return (
    <li className={`task-item${completed ? ' completed' : ''}`}>
      <input
        type="checkbox"
        checked={completed}
        onChange={handleToggle}
        className="task-item__check"
      />

      {editing ? (
        <input
          ref={editRef}
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="task-item__edit"
        />
      ) : (
        <span
          className="task-item__text"
          onDoubleClick={handleEdit}
          title="Двічі клікніть для редагування"
        >
          {text}
        </span>
      )}

      <div className="task-item__actions">
        {!editing && (
          <button onClick={handleEdit} className="btn-icon" title="Редагувати">✏️</button>
        )}
        <button onClick={handleDelete} className="btn-icon" title="Видалити">🗑️</button>
      </div>
    </li>
  );
}
