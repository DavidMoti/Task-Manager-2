// Get HTML elements
const titleInput = document.getElementById("taskTitle");
const dateInput = document.getElementById("taskDate");
const priorityInput = document.getElementById("taskPriority");
const addButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const clearButton = document.getElementById("clearAll");
const filterButtons = document.querySelectorAll(".filters button");

// Load tasks from localStorage or start empty
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function showTasks() {
  taskList.innerHTML = ""; // Clear previous tasks

  tasks.forEach((task, index) => {
    // Apply filter
    if (currentFilter === "completed" && !task.completed) return;
    if (currentFilter === "active" && task.completed) return;

    // Add task HTML
    taskList.innerHTML += `
      <li class="task ${task.completed ? "completed" : ""}">
        <strong>${task.title}</strong> - 
        <small>${task.date || "No due date"}</small> - 
        <span class="priority">${task.priority.toUpperCase()}</span>
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">🗑</button>
      </li>
    `;
  });
}

// Add a new task
function addTask() {
  if (!titleInput.value.trim()) return; // Do not add empty task

  tasks.push({
    title: titleInput.value,
    date: dateInput.value,
    priority: priorityInput.value,
    completed: false,
  });

  titleInput.value = "";
  dateInput.value = "";

  saveTasks();
  showTasks();
}

// Toggle completed
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  showTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  showTasks();
}

// Clear all tasks
clearButton.addEventListener("click", () => {
  tasks = [];
  saveTasks();
  showTasks();
});

// Filter tasks
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    showTasks();
  });
});

// Add task on button click
addButton.addEventListener("click", addTask);

// Show tasks on page load
showTasks();