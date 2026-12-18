export const priorities = {
  low: 'Низький',
  medium: 'Середній',
  high: 'Високий',
};

export function createTask(text, priority = 'medium', due = '', id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`) {
  const trimmed = text.trim();
  if (!trimmed) return null;
  return { id, text: trimmed, priority, due, completed: false };
}

export function addTask(tasks, task) {
  return task ? [task, ...tasks] : tasks;
}

export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
}

export function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

export function editTask(tasks, id, text) {
  const trimmed = text.trim();
  return trimmed ? tasks.map(task => task.id === id ? { ...task, text: trimmed } : task) : tasks;
}

export function clearCompleted(tasks) {
  return tasks.filter(task => !task.completed);
}

export function filterTasks(tasks, filter = 'all', query = '') {
  const q = query.trim().toLocaleLowerCase('uk');
  return tasks.filter(task =>
    (filter === 'all' || (filter === 'completed' ? task.completed : !task.completed)) &&
    task.text.toLocaleLowerCase('uk').includes(q)
  );
}

export function taskStats(tasks) {
  const completed = tasks.filter(task => task.completed).length;
  return { total: tasks.length, active: tasks.length - completed, completed };
}

export function todayISO() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}
