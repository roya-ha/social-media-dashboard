import { loadPosts, initPostEvents } from "./posts.js";
import { loadUsers, initUserEvents } from "./users.js";
import { loadTodos, initTodoEvents } from "./todos.js";
import { showView } from "./ui.js";

document.querySelector("header nav").addEventListener("click", (event) => {
  const button = event.target.closest(".nav-btn");
  if (!button) return;
  showView(button.dataset.view);
});

initPostEvents();
initUserEvents();
initTodoEvents();
loadPosts();
loadUsers();
loadTodos();
showView("posts");
