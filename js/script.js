const input = document.querySelector(".todoapp__input");
const form = document.querySelector(".todoapp__form");
const ul = document.querySelector(".list");
const todoNav = document.querySelector(".todoapp__nav");
const navItems = document.querySelectorAll(".nav__item");

import state from "./state.js";

let taskID = 0;

function init() {
  const stored = localStorage.getItem("tasks");
  const data = stored ? JSON.parse(stored) : null;

  state.todos = data || [];

  taskID =
    state.todos.length > 0 ?
      Math.max(...state.todos.map((task) => task.id)) + 1
    : 0;

  generateUI();
}

init();

function navItemsReset() {
  navItems.forEach((item) => item.classList.remove("nav__item--active"));
}

const filterTasks = (e) => {
  if (e.target.classList.contains("nav__item") === false) return;

  navItemsReset();
  e.target.classList.add("nav__item--active");

  state.filter = e.target.textContent.toLowerCase();

  generateUI();
};

const editTask = (e) => {
  if (e.target.classList.length === 0) return;

  if (e.target.classList.contains("list__button")) {
    const id = Number(e.target.parentNode.dataset.id);
    const taskID = state.todos.findIndex((task) => task.id === id);

    state.todos.splice(taskID, 1);

    localStorage.setItem("tasks", JSON.stringify(state.todos));
    generateUI();
  }

  if (e.target.classList.contains("check-box")) {
    const id = Number(e.target.parentNode.dataset.id);
    const task = state.todos.find((task) => task.id === id);

    task.completed = e.target.checked;
    localStorage.setItem("tasks", JSON.stringify(state.todos));

    generateUI();
  }
};

function generateUI() {
  ul.textContent = "";

  if (state.todos.length > 0) {
    todoNav.classList.add("active");
  } else {
    todoNav.classList.remove("active");
    state.filter = "all";
    navItemsReset();
    document.querySelector(".nav__item").classList.add("nav__item--active");
    ul.innerHTML = `<p class="list__empty-info">Brak zadań.</p>`;
  }

  let tasks;

  if (state.filter === "all") {
    tasks = state.todos;
  } else if (state.filter === "active") {
    tasks = state.todos.filter((task) => task.completed === false);
  } else {
    tasks = state.todos.filter((task) => task.completed === true);
  }

  tasks.forEach((task, i) => {
    const date = new Date().toLocaleDateString();
    const li = document.createElement("li");
    li.innerHTML = `<label class="list__label">
        <input type="checkbox" class="check-box" ${task.completed ? "checked" : ""}></input>
        <span class="list__text ${task.completed ? "list__text--deleted" : ""}">${task.text}</span>
      </label> 
      <span class="list__date">${date}</span>
      <button class="btn list__button" aria-label="Delete task">Delete</button>`;
    li.className = "list__item";
    li.dataset.id = task.id;
    ul.append(li);
  });
}

const addTask = (e) => {
  e.preventDefault();
  const taskValue = input.value.trim();
  if (!taskValue) return;
  state.todos.push({ id: taskID, text: taskValue, completed: false });
  localStorage.setItem("tasks", JSON.stringify(state.todos));
  input.value = "";
  taskID++;
  generateUI();
};

form.addEventListener("submit", addTask);
ul.addEventListener("click", editTask);
todoNav.addEventListener("click", filterTasks);
