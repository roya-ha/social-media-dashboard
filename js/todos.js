import { getTodos } from "./api.js";
import { toggleLoader, showError, hideError, clearContainer } from "./ui.js";

let allTodos = [];
let currentFilter = "all";
const todosList = document.querySelector("#todos-list");
const filterBar = document.querySelector(".todo-filters");

function createTodoItem(todo) {
  const item = document.createElement("li");
  item.className = "todo-item";
  item.classList.toggle("completed", todo.completed);

  const title = document.createElement("span");
  title.textContent = todo.title;

  const badge = document.createElement("span");
  badge.className = todo.completed ? "badge badge-done" : "badge badge-pending";
  badge.textContent = todo.completed ? "Completed" : "Pending";

  item.append(title, badge);
  return item;
}

function updateCounters() {
  const total = allTodos.length;
  const completed = allTodos.filter((todo) => todo.completed).length;
  const pending = total - completed;

  document.querySelector("#total-count").textContent = total;
  document.querySelector("#completed-count").textContent = completed;
  document.querySelector("#pending-count").textContent = pending;
  document.querySelector("#stat-tasks").textContent = total;
}

function getVisibleTodos() {
  if (currentFilter === "completed") {
    return allTodos.filter((todo) => todo.completed);
  }
  if (currentFilter === "pending") {
    return allTodos.filter((todo) => !todo.completed);
  }
  return allTodos;
}

function renderTodos() {
  clearContainer(todosList);
  getVisibleTodos().forEach((todo) => {
    todosList.append(createTodoItem(todo));
  });
}

export async function loadTodos() {
  hideError();
  toggleLoader(true);
  try {
    allTodos = await getTodos();
    updateCounters();
    renderTodos();
  } catch (error) {
    console.error(error);
    showError("Could not load todos. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

export function initTodoEvents() {
  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    currentFilter = button.dataset.filter;

    filterBar.querySelectorAll(".filter-btn").forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });

    renderTodos();
  });
}
