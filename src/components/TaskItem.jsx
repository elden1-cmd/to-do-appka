import { useRef, useState } from 'react';
import { priorities, todayISO } from '../taskUtils.js';
import Icon from './Icon.jsx';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const finished = useRef(false);
  const late = task.due && task.due < todayISO() && !task.completed;

  function startEdit() {
    if (editing) return;
    finished.current = false;
    setDraft(task.text);
    setEditing(true);
  }

  function finishEdit(commit) {
    if (finished.current) return;
    finished.current = true;
    if (commit) onEdit(task.id, draft);
    setEditing(false);
  }

  return (
    <li className={'task' + (task.completed ? ' completed' : '')}>
      <input type="checkbox" className="check" checked={task.completed} onChange={() => onToggle(task.id)}
        aria-label={`Позначити «${task.text}» як ${task.completed ? 'активне' : 'виконане'}`} />
      <div className="task-body">
        {editing ? (
          <input className="edit-input" autoFocus aria-label="Редагування тексту завдання" value={draft}
            onFocus={event => event.target.setSelectionRange(event.target.value.length, event.target.value.length)}
            onChange={event => setDraft(event.target.value)} onBlur={() => finishEdit(true)}
            onKeyDown={event => {
              if (event.key === 'Enter') { event.preventDefault(); finishEdit(true); }
              if (event.key === 'Escape') finishEdit(false);
            }} />
        ) : <span className="task-text" onDoubleClick={startEdit}>{task.text}</span>}
        <div className="meta">
          <span className={'badge ' + task.priority}>{priorities[task.priority] || priorities.medium}</span>
          {task.due && <span className={'due' + (late ? ' late' : '')}>
            <Icon name="calendar" /> {task.due.split('-').reverse().join('.')}{late ? ' · Прострочено' : ''}
          </span>}
        </div>
      </div>
      <div className="actions">
        <button type="button" className="action" onClick={startEdit}
          aria-label="Редагувати завдання" title="Редагувати завдання"><Icon name="edit" /></button>
        <button type="button" className="action delete" onClick={() => onDelete(task.id)}
          aria-label="Видалити завдання" title="Видалити завдання"><Icon name="trash" /></button>
      </div>
    </li>
  );
}
