import Icon from './Icon.jsx';
import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, total, onToggle, onDelete, onEdit }) {
  return (
    <section className="list-area" aria-label="Перелік завдань">
      {tasks.length ? (
        <ul>{tasks.map(task => <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />)}</ul>
      ) : (
        <div className="empty">
          <Icon name="empty" />
          <p>{total ? 'Завдань не знайдено.' : 'Список порожній. Додайте своє перше завдання!'}</p>
        </div>
      )}
    </section>
  );
}
