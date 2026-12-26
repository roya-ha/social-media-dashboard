import { loadPosts, initPostEvents, renderFavorites } from "./posts.js";
import { loadUsers, initUserEvents } from "./users.js";
import { loadTodos, initTodoEvents } from "./todos.js";
import { initTheme } from "./theme.js";
import { showView } from "./ui.js";

document.querySelector("header nav").addEventListener("click", (event) => {
  const button = event.target.closest(".nav-btn");
  if (!button) return;

  if (button.dataset.view === "favorites") {
    renderFavorites();
  }
  showView(button.dataset.view);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

initPostEvents();
initUserEvents();
initTodoEvents();
initTheme();
loadPosts();
loadUsers();
loadTodos();
showView("posts");
