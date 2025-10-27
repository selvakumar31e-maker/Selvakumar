const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const clearAllBtn = document.getElementById("clearAllBtn");

// Load tasks from localStorage
window.addEventListener("load", loadTasks);

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToUI(task.text, task.completed));
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector(".task-text").textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add new task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return alert("Enter a task!");
  addTaskToUI(text);
  taskInput.value = "";
  saveTasks();
});

function addTaskToUI(text, completed = false) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  // Mark complete toggle
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  const btnGroup = document.createElement("div");
  btnGroup.className = "btn-group";

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.innerHTML = "✏️";
  editBtn.title = "Edit Task";
  editBtn.addEventListener("click", () => {
    if (span.isContentEditable) {
      span.contentEditable = "false";
      editBtn.innerHTML = "✏️";
      saveTasks();
    } else {
      span.contentEditable = "true";
      span.focus();
      editBtn.innerHTML = "💾";
    }
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.innerHTML = "🗑️";
  delBtn.title = "Delete Task";
  delBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(delBtn);
  li.appendChild(span);
  li.appendChild(btnGroup);
  taskList.appendChild(li);
}

// Search / filter tasks
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  document.querySelectorAll("#taskList li").forEach(li => {
    const text = li.querySelector(".task-text").textContent.toLowerCase();
    li.style.display = text.includes(term) ? "flex" : "none";
  });
});

// Clear all tasks
clearAllBtn.addEventListener("click", () => {
  if (confirm("Clear all tasks?")) {
    taskList.innerHTML = "";
    localStorage.removeItem("tasks");
  }
});
