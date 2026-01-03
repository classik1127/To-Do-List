const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

addBtn.onclick = function () {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  tasks.push(taskText);
  taskInput.value = "";
  displayTasks();
};

function displayTasks() {
  taskList.textContent = "";

  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement("li");
    li.textContent = tasks[i];

    li.onclick = function () {
      li.classList.toggle("completed");
    };

    const del = document.createElement("span");
    del.textContent = "✖";
    del.className = "delete";

    del.onclick = function (event) {
      event.stopPropagation();
      tasks.splice(i, 1);
      displayTasks();
    };

    li.appendChild(del);
    taskList.appendChild(li);
  }
}
