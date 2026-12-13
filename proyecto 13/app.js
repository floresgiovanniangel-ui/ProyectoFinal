// Referencias del DOM y objeto contenedor de tareas
const form = document.getElementById("form");
const input = document.getElementById("input");
const taskList = document.getElementById("task-list");
const template = document.getElementById("template").content;
const fragment = document.createDocumentFragment();

let tasks = {};

// Carga inicial desde localStorage
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }
  printTasks();
});

// Delegación de eventos en el contenedor de la lista
taskList.addEventListener("click", (e) => {
  btnAction(e);
});

// Interceptar evento submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  setTasks(e);
});

// Validación de entrada, creación de objeto de tarea y reseteo de formulario
const setTasks = (e) => {
  if (input.value.trim() === "") {
    alert("Por favor, escribe una tarea antes de agregarla.");
    input.focus();
    return;
  }

  const task = {
    id: Date.now(),
    text: input.value.trim(),
    state: false,
  };

  tasks[task.id] = task;
  form.reset();
  input.focus();
  printTasks();
};

// Renderizado de tareas y persistencia en localStorage
const printTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));

  if (Object.values(tasks).length === 0) {
    taskList.innerHTML = `
      <div class="alert">
        <span>No hay tareas pendientes</span>
      </div>
    `;
    return;
  }

  taskList.innerHTML = "";

  Object.values(tasks).forEach((task) => {
    const clone = template.cloneNode(true);
    const cardMain = clone.querySelector(".card__main");
    const textEl = clone.querySelector("p");
    const checkBtn = clone.querySelector(".task-check-icon");
    const undoBtn = clone.querySelector(".undo-icon");
    const deleteBtn = clone.querySelector(".task-trash-icon");

    textEl.textContent = task.text;

    if (task.state) {
      cardMain.classList.replace("yellow", "green");
      checkBtn.classList.replace("block", "none");
      undoBtn.classList.replace("none", "block");
      textEl.classList.add("line-through");
    } else {
      cardMain.classList.replace("green", "yellow");
      checkBtn.classList.replace("none", "block");
      undoBtn.classList.replace("block", "none");
      textEl.classList.remove("line-through");
    }

    checkBtn.dataset.id = task.id;
    undoBtn.dataset.id = task.id;
    deleteBtn.dataset.id = task.id;

    fragment.appendChild(clone);
  });

  taskList.appendChild(fragment);
};

// Acciones de completar, deshacer y eliminar mediante dataset.id
const btnAction = (e) => {
  e.stopPropagation();

  if (e.target.classList.contains("task-check-icon")) {
    tasks[e.target.dataset.id].state = true;
    printTasks();
  }

  if (e.target.classList.contains("undo-icon")) {
    tasks[e.target.dataset.id].state = false;
    printTasks();
  }

  if (e.target.classList.contains("task-trash-icon")) {
    delete tasks[e.target.dataset.id];
    printTasks();
  }
};
