export default function TaskStats({ stats, onClearCompleted }) {
  return (
    <footer>
      <div className="stats" aria-live="polite">
        <span>Всього: <strong>{stats.total}</strong></span>
        <span>Активних: <strong>{stats.active}</strong></span>
        <span>Виконаних: <strong>{stats.completed}</strong></span>
      </div>
      <button type="button" className="clear" disabled={!stats.completed} onClick={onClearCompleted}>Очистити виконані</button>
    </footer>
  );
}
