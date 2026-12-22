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
