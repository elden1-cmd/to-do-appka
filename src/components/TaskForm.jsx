import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { createTask, priorities } from '../taskUtils.js';

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [due, setDue] = useState('');
  const input = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    const task = createTask(text, priority, due);
    if (!task) return;
    onAdd(task);
    setText('');
    setPriority('medium');
    setDue('');
    input.current?.focus();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="add-row">
        <input id="taskInput" ref={input} value={text} onChange={event => setText(event.target.value)}
          aria-label="Текст нового завдання" placeholder="Що потрібно зробити?.." autoComplete="off" required />
        <button className="add" type="submit"><Icon name="plus" /> Додати</button>
      </div>
      <div className="options">
        <label>Пріоритет:
          <select id="prioritySelect" value={priority} onChange={event => setPriority(event.target.value)}>
            {Object.entries(priorities).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>Дедлайн:
          <input id="dueDateInput" type="date" value={due} onChange={event => setDue(event.target.value)} />
        </label>
      </div>
    </form>
  );
}
