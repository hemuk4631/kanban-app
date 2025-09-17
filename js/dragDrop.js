import { saveTasks } from './storage.js';
import { tasks } from './main.js';

// This function enables drag-and-drop functionality for task cards
export function enableDragAndDrop() {
  // Select all draggable task cards and all task containers (columns)
  const draggables = document.querySelectorAll('.task');
  const containers = document.querySelectorAll('.task-container');

  // Add drag events to each task card
  draggables.forEach((task) => {
    // When dragging starts, add a CSS class to style the task as "being dragged"
    task.addEventListener('dragstart', () => {
      task.classList.add('dragging');
    });

    // When dragging ends, remove that CSS class
    task.addEventListener('dragend', () => {
      task.classList.remove('dragging');
    });
  });

  // Add drag-and-drop events to each container (To Do, In Progress, Done)
  containers.forEach((container) => {
    // While dragging over a container, allow dropping (by preventing default behavior)
    container.addEventListener('dragover', (e) => {
      e.preventDefault();
      container.classList.add('drag-over'); // Add a highlight effect
    });

    // When the dragged item leaves the container, remove the highlight
    container.addEventListener('dragleave', () => {
      container.classList.remove('drag-over');
    });

    // When a task is dropped into a container
    container.addEventListener('drop', () => {
      // Find the currently dragged element
      const dragged = document.querySelector('.dragging');
      if (dragged) {
        // The new status is determined by the container’s ID
        const newStatus = container.id;
        const taskId = dragged.dataset.id;

        // Step 4: Update the task in the tasks array
        const task = tasks.find((t) => t.id === taskId);
        if (task) {
          task.status = newStatus; // Update the status
          saveTasks(tasks); // Save updated tasks in localStorage
        }

        // Move the actual DOM element into the new container
        container.appendChild(dragged);
      }
      // Remove the highlight after dropping
      container.classList.remove('drag-over');
    });
  });
}

