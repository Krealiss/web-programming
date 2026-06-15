import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  // lazy initializer — читаємо localStorage один раз при монтуванні
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  // синхронізація з localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // логування змін для дебагу
  useEffect(() => {
    const active = tasks.filter(t => !t.completed).length;
    console.log(`[tasks] всього: ${tasks.length}, активних: ${active}`);
  }, [tasks]);

  const addTask = useCallback((text) => {
    setTasks(prev => [
      ...prev,
      { id: Date.now(), text, completed: false, createdAt: new Date().toISOString() },
    ]);
  }, []);

  const editTask = useCallback((id, text) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text } : t));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  return (
    <TaskContext.Provider value={{ tasks, theme, addTask, editTask, toggleTask, deleteTask, toggleTheme }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
}
