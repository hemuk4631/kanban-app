import { createElement } from './domUtils.js';
import { enableDragAndDrop } from './dragDrop.js';

export function renderTasks(tasks) {
  // Clear old tasks
  ['todo', 'in-progress', 'done'].forEach((status) => {
    document.getElementById(status).innerHTML = '';
  });

  // Render all tasks
  tasks.forEach((task) => {
    const taskEl = createElement('div', 'task');
    taskEl.setAttribute('draggable', 'true');
    taskEl.dataset.id = task.id;

    const title = createElement('h4', '', task.title);
    const desc = createElement('p', '', task.description);

    taskEl.appendChild(title);
    taskEl.appendChild(desc);

    document.getElementById(task.status).appendChild(taskEl);
  });

  enableDragAndDrop();
}
