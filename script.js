const taskInput = document.getElementById("task-name");
const timeInput = document.getElementById("task-time");
const taskList = document.getElementById("tasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks on load
window.onload = renderTasks;

function addTask() {
  const name = taskInput.value.trim();
  const time = timeInput.value;

  if (name === "" || time === "") {
    alert("Please enter task and time");
    return;
  }

  const task = {
    id: Date.now(),
    name,
    time,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  taskInput.value = "";
  timeInput.value = "";
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.sort((a, b) => a.time.localeCompare(b.time));

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.time} - ${task.name}
      </span>
      <div class="task-actions">
        <button onclick="toggleTask(${task.id})">✔</button>
        <button onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}