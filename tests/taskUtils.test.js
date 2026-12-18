import test from 'node:test';
import assert from 'node:assert/strict';
import { createTask, addTask, toggleTask, deleteTask, editTask, clearCompleted, filterTasks, taskStats } from '../src/taskUtils.js';

const taskA = createTask('  Зробити звіт  ', 'high', '2026-12-20', 'a');
const taskB = createTask('Прочитати лекцію', 'low', '', 'b');

test('adds a trimmed task with priority, deadline and active status', () => {
  assert.deepEqual(addTask([], taskA), [{ id: 'a', text: 'Зробити звіт', priority: 'high', due: '2026-12-20', completed: false }]);
});
test('rejects empty input', () => {
  assert.equal(createTask('  '), null);
  assert.deepEqual(addTask([taskA], null), [taskA]);
});
test('changes status in both directions without mutating original', () => {
  const next = toggleTask([taskA, taskB], 'a');
  assert.equal(next[0].completed, true);
  assert.equal(taskA.completed, false);
  assert.equal(toggleTask(next, 'a')[0].completed, false);
});
test('deletes only the selected task', () => {
  assert.deepEqual(deleteTask([taskA, taskB], 'a'), [taskB]);
});
test('filters all, active, completed and query', () => {
  const tasks = toggleTask([taskA, taskB], 'b');
  assert.equal(filterTasks(tasks, 'all').length, 2);
  assert.deepEqual(filterTasks(tasks, 'active'), [taskA]);
  assert.deepEqual(filterTasks(tasks, 'completed').map(t => t.id), ['b']);
  assert.deepEqual(filterTasks(tasks, 'all', 'ЗВІТ'), [taskA]);
  assert.deepEqual(filterTasks(tasks, 'completed', 'звіт'), []);
});
test('edits text, rejects blank edit', () => {
  assert.equal(editTask([taskA], 'a', ' Новий текст ')[0].text, 'Новий текст');
  assert.deepEqual(editTask([taskA], 'a', ' '), [taskA]);
});
test('computes counters and clears completed tasks', () => {
  const tasks = toggleTask([taskA, taskB], 'b');
  assert.deepEqual(taskStats(tasks), {total: 2, active: 1, completed: 1});
  assert.deepEqual(clearCompleted(tasks), [taskA]);
  assert.deepEqual(taskStats([]), {total: 0, active: 0, completed: 0});
});
