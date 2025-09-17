import { createElement } from './domUtils.js';
import { enableDragAndDrop } from './dragDrop.js';

export function renderTasks(tasks) {
// Clear old tasks
  // Here I loop through the three columns: To Do, In Progress, and Done.
  // For each column, I clear its inner HTML. This ensures we don’t duplicate tasks whenever we re-render — it resets the board first.
  ['todo', 'in-progress', 'done'].forEach((status) => {
    document.getElementById(status).innerHTML = '';
  });

// Render all tasks
  // here I loop over the tasks array, which contains all the saved tasks.
  tasks.forEach((task) => {
    const taskEl = createElement('div', 'task'); // For each task, I create a new 'div' element with the class 'task' using my utility function createElement.
    taskEl.setAttribute('draggable', 'true'); // I set the draggable attribute to true, which allows the card to be dragged across columns.
    taskEl.dataset.id = task.id; // I also store the task’s unique ID in a data-id attribute, so we can identify which task is being dragged later.

// Adding content to the task card
    const title = createElement('h4', '', task.title); // 'h4' element for the task title
    const desc = createElement('p', '', task.description); // 'p' element for the description.

// append both 'h4' and 'p' inside the task card div
    taskEl.appendChild(title);
    taskEl.appendChild(desc);

// Placing the task in the right column    
    document.getElementById(task.status).appendChild(taskEl); // Each task has a status property, which can be 'todo','in-progress', or 'done'. Here I grab the correct column by ID and append the task card inside it
  });
// Enabling drag and drop
  enableDragAndDrop(); // This function re-applies the drag-and-drop event listeners to all the tasks we just rendered. Without this step new tasks wouldn’t be draggable because they weren’t part of the DOM when we first set up drag-and-drop.
}
