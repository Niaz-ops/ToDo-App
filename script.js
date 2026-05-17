let tasks = [];
let currentFilter = "all";

function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let task = {
    text: taskText,
    completed: false
  };

  tasks.push(task);
  input.value = "";
  showTasks();
}

function showTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach(function(task, index) {
    if (currentFilter === "completed" && !task.completed) return;
    if (currentFilter === "pending" && task.completed) return;

    let card = document.createElement("div");
    card.className = "task-card";

    let circle = document.createElement("div");
    circle.className = task.completed ? "circle checked" : "circle";
    circle.onclick = function() {
      toggleTask(index);
    };

    let text = document.createElement("p");
    text.className = task.completed ? "task-text completed" : "task-text";
    text.innerText = task.text;

    let deleteBtn = document.createElement("span");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "🗑";
    deleteBtn.onclick = function() {
      deleteTask(index);
    };

    card.appendChild(circle);
    card.appendChild(text);
    card.appendChild(deleteBtn);

    taskList.appendChild(card);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}

function filterTasks(filter) {
  currentFilter = filter;

  let buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(function(btn) {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");
  showTasks();
}