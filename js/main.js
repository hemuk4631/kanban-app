// Import helper functions for storage and rendering
import { loadTasks, saveTasks } from './storage.js';
import { renderTasks } from './render.js';

// Load existing tasks from localStorage when the app starts
// If no tasks are saved yet, loadTasks() will return an empty array
export let tasks = loadTasks();

// Get references to the form and input fields
const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const descInput = document.getElementById('task-desc');

// Initial rendering of the tasks onto the board
// This displays any previously saved tasks
renderTasks(tasks);

// Listen for form submission (when user adds a new task)
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevents page reload when form is submitted

  // Create a new task object
  const newTask = {
    id: Date.now().toString(), // unique ID for each task
    title: titleInput.value.trim(), // task title entered by the user
    description: descInput.value.trim(), // task description
    status: 'todo', // new tasks always start in the "To Do" column
  };

  // Add the new task to the tasks array
  tasks.push(newTask);

  // Save updated tasks array into localStorage
  saveTasks(tasks);

  // Re-render the task board so the new task appears immediately
  renderTasks(tasks);

  // Clear the form inputs for the next task
  form.reset();
});
