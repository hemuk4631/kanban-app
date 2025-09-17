import { saveTasks } from './storage.js';
import { tasks } from './main.js';

export function enableDragAndDrop() {
  const draggables = document.querySelectorAll('.task');
  const containers = document.querySelectorAll('.task-container');

  draggables.forEach((task) => {
    task.addEventListener('dragstart', () => {
      task.classList.add('dragging');
    });
    task.addEventListener('dragend', () => {
      task.classList.remove('dragging');
    });
  });

  containers.forEach((container) => {
    container.addEventListener('dragover', (e) => {
      e.preventDefault();
      container.classList.add('drag-over');
    });

    container.addEventListener('dragleave', () => {
      container.classList.remove('drag-over');
    });

    container.addEventListener('drop', () => {
      const dragged = document.querySelector('.dragging');
      if (dragged) {
        const newStatus = container.id;
        const taskId = dragged.dataset.id;

        // Update tasks array
        const task = tasks.find((t) => t.id === taskId);
        if (task) {
          task.status = newStatus;
          saveTasks(tasks);
        }

        container.appendChild(dragged);
      }
      container.classList.remove('drag-over');
    });
  });
}
