// A constant key name for storing tasks in localStorage.
const STORAGE_KEY = 'kanban-tasks';

// Save tasks to localStorage
export function saveTasks(tasks) {
  // localStorage can only store strings, so we convert our tasks array into JSON
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Load tasks from localStorage
export function loadTasks() {
  // Get the string from localStorage and convert it back into an array using JSON.parse
  // If there is nothing saved yet, return an empty array instead of null
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

