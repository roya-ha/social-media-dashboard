const loader = document.querySelector("#loader");
const errorBox = document.querySelector("#error-message");

export function toggleLoader(isLoading) {
  loader.classList.toggle("hidden", !isLoading);
}

export function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}

export function hideError() {
  errorBox.classList.add("hidden");
}

export function clearContainer(element) {
  element.innerHTML = "";
}

export function getInitials(name) {
  const words = name.split(" ");
  const cleanWords = words.filter((word) => !word.endsWith("."));
  const first = cleanWords[0];
  const last = cleanWords[cleanWords.length - 1];
  const firstLetter = first[0];
  const lastLetter = last[0];
  const letters = (firstLetter + lastLetter).toUpperCase();

  if (cleanWords.length === 1) {
    const letter = firstLetter.toUpperCase();
    return letter;
  }
  return letters;
}

export function createAvatar(name, isLarge) {
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  if (isLarge) {
    avatar.classList.add("avatar-lg");
  }
  avatar.textContent = getInitials(name);
  avatar.setAttribute("aria-hidden", "true");
  return avatar;
}

export function showView(viewName, tabName = viewName) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("hidden", view.id !== `${viewName}-view`);
  });
  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === tabName);
  });
}
