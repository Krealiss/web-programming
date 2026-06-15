import { useState, useCallback } from 'react';
import { TaskProvider, useTaskContext } from './context/TaskContext.jsx';
import AddTask   from './components/AddTask.jsx';
import TaskFilter from './components/TaskFilter.jsx';
import TaskList  from './components/TaskList.jsx';
import './index.css';

// AppContent окремо, щоб useTaskContext міг звернутись до Provider вище
function AppContent() {
  const { theme, toggleTheme } = useTaskContext();
  const [filter, setFilter] = useState('all');

  const handleFilterChange = useCallback((f) => setFilter(f), []);

  return (
    <div className="app" data-theme={theme}>
      <header className="header">
        <h1>Task Manager</h1>
        <button className="theme-toggle" onClick={toggleTheme} title="Змінити тему">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      <main className="main">
        <AddTask />
        <TaskFilter current={filter} onChange={handleFilterChange} />
        <TaskList filter={filter} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}
