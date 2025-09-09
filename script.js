// Ensure code runs after the HTML document is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // 1) Select DOM elements
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList  = document.getElementById('task-list');

  // 2) Define addTask function
  function addTask() {
    // Get and trim input value
    const taskText = taskInput.value.trim();

    // If empty, alert and stop
    if (taskText === '') {
      alert('Please enter a task');
      return;
    }

    // Create list item for task
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create Remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';

    // Remove task on click
    removeBtn.onclick = () => {
      taskList.removeChild(li);
    };

    // Append button to li, and li to the list
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = '';
  }

  // 3) Attach event listeners
  addButton.addEventListener('click', addTask);

  // Add on Enter keypress
  taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // 4) Invoke addTask on DOMContentLoaded (per instructions).
  // Guard against empty input so it doesn't alert on load.
  if (taskInput.value.trim() !== '') {
    addTask();
  }
});

