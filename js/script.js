const input = document.querySelector(".form__input");
const form = document.querySelector(".form");
const ul = document.querySelector(".list");
const todoNav = document.querySelector(".nav");
const navItems = document.querySelectorAll(".nav__item");

const listManagment = document.querySelector(".list-managment");
const heading = document.querySelector(".todo-number");
const tasksToDoAmount = document.querySelector(".number");

import state from "./state.js";

function init() {
  const stored = localStorage.getItem("tasks");
  const data = stored ? JSON.parse(stored) : null;

  state.todos = data || [];

  generateUI();
}

init();

const removeFinishedTasks = (e) => {
  if (!e.target.classList.contains("btn--removeFinished")) return;
  state.todos = state.todos.filter((task) => !task.completed);

  localStorage.setItem("tasks", JSON.stringify(state.todos));
  generateUI();
};

function navItemsReset() {
  navItems.forEach((item) => item.classList.remove("nav__item--active"));
}

const filterTasks = (e) => {
  if (e.target.classList.contains("nav__item") === false) return;

  navItemsReset();
  e.target.classList.add("nav__item--active");

  state.filter = e.target.dataset.filter;

  generateUI();
};

const editTask = (e) => {
  if (e.target.classList.contains("list__button")) {
    const id = String(e.target.parentNode.dataset.id);

    state.todos = state.todos.filter((task) => task.id !== id);
    localStorage.setItem("tasks", JSON.stringify(state.todos));
    generateUI();
  }

  if (e.target.classList.contains("check-box")) {
    const id = String(e.target.closest(".list__item").dataset.id);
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
    listManagment.classList.add("active");
    heading.classList.add("active");
    tasksToDoAmount.textContent = state.todos.filter(
      (task) => task.completed === false,
    ).length;
  } else {
    todoNav.classList.remove("active");
    state.filter = "all";
    navItemsReset();
    document.querySelector(".nav__item").classList.add("nav__item--active");
    ul.innerHTML = `<p class="list__empty-info">Brak zadań.</p>`;
    listManagment.classList.remove("active");
    heading.classList.remove("active");
  }

  let tasks;

  if (state.filter === "all") {
    tasks = state.todos;
  } else if (state.filter === "active") {
    tasks = state.todos.filter((task) => task.completed === false);
  } else {
    tasks = state.todos.filter((task) => task.completed === true);
    heading.classList.remove("active");
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `<label class="list__label">
        <input type="checkbox" class="check-box" ${task.completed ? "checked" : ""}/>
        <span class="list__text ${task.completed ? "list__text--deleted" : ""}">${task.text}</span>
      </label> 
      <span class="list__date">${task.date}</span>
      <button class="btn list__button" aria-label="Delete task">Delete</button>`;
    li.className = "list__item";
    li.dataset.id = task.id;
    ul.append(li);
  });

  console.log(state);
}

const addTask = (e) => {
  e.preventDefault();
  const taskValue = input.value.trim();
  if (!taskValue) return;
  state.todos.push({
    id: crypto.randomUUID(),
    text: taskValue,
    completed: false,
    date: new Date().toLocaleDateString(),
  });
  localStorage.setItem("tasks", JSON.stringify(state.todos));
  input.value = "";
  generateUI();
};

form.addEventListener("submit", addTask);
ul.addEventListener("click", editTask);
todoNav.addEventListener("click", filterTasks);
listManagment.addEventListener("click", removeFinishedTasks);