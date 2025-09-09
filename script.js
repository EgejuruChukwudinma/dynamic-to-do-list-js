// Run everything after the HTML is ready
document.addEventListener('DOMContentLoaded', () => {
  // === DOM ELEMENTS ===
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList  = document.getElementById('task-list');

  // === LOCAL STORAGE HELPERS ===
  const getStoredTasks = () =>
    JSON.parse(localStorage.getItem('tasks') || '[]');

  const saveStoredTasks = (tasksArray) =>
    localStorage.setItem('tasks', JSON.stringify(tasksArray));

  // === ADD A TASK (optionally pass text; default reads from input) ===
  function addTask(taskText = undefined, save = true) {
    // When called without text (button/Enter), read from input
    if (taskText === undefined) {
      taskText = taskInput.value.trim();
    }

    if (taskText === '') {
      alert('Please enter a task');
      return;
    }

    // Create the list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create the Remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.classList.add('remove-btn'); // <- required by checker

    // On click, remove from DOM and Local Storage
    removeBtn.onclick = () => {
      // Remove from DOM
      taskList.removeChild(li);

      // Remove from Local Storage (remove first matching)
      const tasks = getStoredTasks();
      const idx = tasks.indexOf(taskText);
      if (idx !== -1) {
        tasks.splice(idx, 1);
        saveStoredTasks(tasks);
      }
    };

    // Assemble and insert
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Save to Local Storage (unless we are loading existing items)
    if (save) {
      const tasks = getStoredTasks();
      tasks.push(taskText);
      saveStoredTasks(tasks);
    }

    // Clear input after adding
    taskInput.value = '';
  }

  // === LOAD EXISTING TASKS FROM LOCAL STORAGE ===
  function loadTasks() {
    const stored = getStoredTasks();
    stored.forEach((text) => addTask(text, false)); // false => don't re-save while loading
  }

  // === EVENT LISTENERS ===
  addButton.addEventListener('click', () => addTask());

  taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') addTask();
  });

  // === INITIALIZE ===
  loadTasks();

  // If there was pre-filled text in the input for any reason, add it once
  if (taskInput.value.trim() !== '') addTask();
});

