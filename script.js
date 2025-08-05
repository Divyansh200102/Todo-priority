let tasks = [];

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const priorityInput = document.getElementById('priorityInput');

  const taskText = taskInput.value.trim();
  const priority = parseInt(priorityInput.value);

  if (!taskText) {
    alert("Task can't be empty!");
    return;
  }

  
  tasks.push({ text: taskText, priority });

  tasks.sort((a, b) => a.priority - b.priority);

  taskInput.value = '';

  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item priority-${task.priority}`;
    li.textContent = `(${task.priority}) ${task.text}`;
    taskList.appendChild(li);
  });
}
