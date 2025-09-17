import { loadTasks, saveTasks } from './storage.js';
import { renderTasks } from './render.js';
export let tasks = loadTasks();
const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const descInput = document.getElementById('task-desc');
renderTasks(tasks);
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const newTask = {
    id: Date.now().toString(),
    title: titleInput.value.trim(),
    description: descInput.value.trim(),
    status: 'todo',
  };

  tasks.push(newTask);
  saveTasks(tasks);
  renderTasks(tasks);

  form.reset();
});
