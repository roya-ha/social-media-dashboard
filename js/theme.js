import { loadFromStorage, saveToStorage } from "./storage.js";

const toggleButton = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const icon = toggleButton.querySelector("i");
  icon.classList.toggle("fa-moon", theme === "light");
  icon.classList.toggle("fa-sun", theme === "dark");
  toggleButton.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
  );
}

export function initTheme() {
  applyTheme(loadFromStorage("theme", "light"));

  toggleButton.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    saveToStorage("theme", next);
  });
}
