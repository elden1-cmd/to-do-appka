import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';
import useLocalStorage from './useLocalStorage.js';
import { addTask, toggleTask, deleteTask, editTask, clearCompleted, filterTasks, taskStats } from './taskUtils.js';

export default function App() {
  const [stored, setTasks] = useLocalStorage('minimal-todo.tasks', []);
  const tasks = Array.isArray(stored) ? stored : [];
  const preferredTheme = globalThis.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  const [theme, setTheme] = useLocalStorage('minimal-todo.theme', preferredTheme);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const stats = taskStats(tasks);
  const visibleTasks = filterTasks(tasks, filter, query);
  const mutate = operation => setTasks(previous => operation(Array.isArray(previous) ? previous : []));

  return (
    <div className="wrapper">
      <main className="app" aria-label="Додаток Список справ">
        <Header theme={theme} onToggleTheme={() => setTheme(previous => previous === 'dark' ? 'light' : 'dark')} />
        <TaskForm onAdd={task => mutate(previous => addTask(previous, task))} />
        <TaskFilters filter={filter} query={query} onFilter={setFilter} onQuery={setQuery} />
        <TaskList tasks={visibleTasks} total={stats.total}
          onToggle={id => mutate(previous => toggleTask(previous, id))}
          onDelete={id => mutate(previous => deleteTask(previous, id))}
          onEdit={(id, text) => mutate(previous => editTask(previous, id, text))} />
        <TaskStats stats={stats} onClearCompleted={() => mutate(clearCompleted)} />
      </main>
      <p className="tip">Порада: двічі клікніть по тексту завдання або натисніть іконку олівця для редагування.</p>
    </div>
  );
}
