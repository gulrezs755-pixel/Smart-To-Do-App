const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");

const allBtn = document.querySelector("#allBtn");
const completedBtn = document.querySelector("#completedBtn");
const pendingBtn = document.querySelector("#pendingBtn");

let tasks = [];

//Load tasks on page load
window.addEventListener("DOMContentLoaded", loadTasks);

//Add Task
addBtn.addEventListener("click", addTask);

//Enter key support
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

//Filter buttons
allBtn.addEventListener("click", () => renderTasks("all"));
completedBtn.addEventListener("click", () => renderTasks("completed"));
pendingBtn.addEventListener("click", () => renderTasks("pending"));

//Add Task Function
function addTask() {
  const taskText = input.value.trim();
  if (taskText === "") return;

  const taskObj = {
    text: taskText,
    completed: false
  };

  tasks.push(taskObj);
  saveTasks();
  renderTasks();

  input.value = "";
}

//Save to Local Storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//Load from Local Storage
function loadTasks() {
  const data = localStorage.getItem("tasks");
  if (data) {
    tasks = JSON.parse(data);
  }
  renderTasks();
}

//Render Tasks with Filter
function renderTasks(filter = "all") {
  list.innerHTML = "";

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter(task => task.completed);
  } else if (filter === "pending") {
    filteredTasks = tasks.filter(task => !task.completed);
  }

  if (filteredTasks.length === 0) {
    list.innerHTML = "<p>No Tasks Found</p>";
    return;
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    if (task.completed) {
      span.classList.add("completed");
      li.classList.add("completed"); // important
    }

    //Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", function () {
      const newText = prompt("Edit your task:", task.text);

      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        saveTasks();
        renderTasks(filter);
      }
    });

    //Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      tasks = tasks.filter(t => t !== task);
      saveTasks();
      renderTasks(filter);
    });

    //Toggle complete
    li.addEventListener("click", function (e) {
      if (e.target.closest("button")) return;

      task.completed = !task.completed;
      saveTasks();
      renderTasks(filter);
    });

    //Append elements
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });
}

