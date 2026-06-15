import { useState, useRef, useCallback } from 'react';
import { useTaskContext } from '../context/TaskContext.jsx';

export default function AddTask() {
  const { addTask } = useTaskContext();
  const [text, setText] = useState('');
  const inputRef = useRef(null); // useRef — щоб повернути фокус після додавання

  const handleAdd = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addTask(trimmed);
    setText('');
    inputRef.current?.focus();
  }, [text, addTask]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') handleAdd();
  }, [handleAdd]);

  return (
    <div className="add-task">
      <input
        ref={inputRef}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Нове завдання..."
        className="add-task__input"
        autoFocus
      />
      <button onClick={handleAdd} className="add-task__btn">
        Додати
      </button>
    </div>
  );
}
