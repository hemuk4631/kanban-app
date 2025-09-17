
// A small reusable function to create DOM elements dynamically
export function createElement(tag, className, text = '') {
  // Creating a new HTML element based on the tag provided (like 'div', 'p', 'h1', etc.)
  const el = document.createElement(tag);

  // If a className is provided, assign it to the element
  // This makes it easy to style the element using CSS classes
  if (className) el.className = className;

  // If text is provided, set it as the inner text of the element
  // This helps avoid writing "element.textContent = ..." every time
  if (text) el.textContent = text;

  // Return the newly created element
  // So that we can append it to the DOM wherever needed
  return el;
}

