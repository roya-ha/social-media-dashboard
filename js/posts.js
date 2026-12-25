import { getPosts, getUsers, getPost, getComments } from "./api.js";
import { loadFromStorage, saveToStorage } from "./storage.js";
import {
  toggleLoader,
  showError,
  hideError,
  clearContainer,
  createAvatar,
  showView,
} from "./ui.js";

let allPosts = [];
let allUsers = [];
let favoriteIds = loadFromStorage("favoriteIds", []);

const grid = document.querySelector("#posts-grid");
const searchInput = document.querySelector("#search-input");
const authorSelect = document.querySelector("#author-select");
const clearButton = document.querySelector("#clear-btn");
const noResult = document.querySelector("#no-result");
const postDetail = document.querySelector("#post-detail");
const commentsList = document.querySelector("#comments-list");

function getPostImageUrl(postId) {
  return `https://picsum.photos/seed/post-${postId}/600/380`;
}

function isFavorite(postId) {
  return favoriteIds.includes(postId);
}

function findAuthorName(userId) {
  const author = allUsers.find((user) => user.id === userId);
  return author ? author.name : "Unknown author";
}

export function createPostCard(post, authorName) {
  const card = document.createElement("article");
  card.className = "post-card";

  const image = document.createElement("img");
  image.className = "post-image";
  image.src = getPostImageUrl(post.id);
  image.alt = post.title;
  image.loading = "lazy";

  const meta = document.createElement("div");
  meta.className = "post-meta";
  const author = document.createElement("span");
  author.textContent = authorName;
  meta.append(createAvatar(authorName), author);

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  body.textContent = post.body;

  const actions = document.createElement("div");
  actions.className = "post-actions";

  const detailsButton = document.createElement("button");
  detailsButton.type = "button";
  detailsButton.className = "btn";
  detailsButton.textContent = "View Details";
  detailsButton.dataset.id = post.id;

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "fav-btn";
  favButton.dataset.favId = post.id;
  favButton.setAttribute("aria-label", "Add to favorites");

  const heartIcon = document.createElement("i");
  heartIcon.className = isFavorite(post.id)
    ? "fa-solid fa-heart"
    : "fa-regular fa-heart";
  heartIcon.setAttribute("aria-hidden", "true");

  favButton.append(heartIcon);
  favButton.classList.toggle("active", isFavorite(post.id));
  favButton.setAttribute("aria-pressed", String(isFavorite(post.id)));
  actions.append(detailsButton, favButton);

  card.append(image, meta, title, body, actions);
  return card;
}

function createCommentCard(comment) {
  const card = document.createElement("article");
  card.className = "comment-card";

  const name = document.createElement("h4");
  name.textContent = comment.name;

  const email = document.createElement("span");
  email.className = "comment-email";
  email.textContent = comment.email;

  const body = document.createElement("p");
  body.textContent = comment.body;

  card.append(name, email, body);
  return card;
}

function renderPosts(posts) {
  clearContainer(grid);
  noResult.classList.toggle("hidden", posts.length > 0);

  posts.forEach((post) => {
    grid.append(createPostCard(post, findAuthorName(post.userId)));
  });
}

function populateAuthors() {
  authorSelect.length = 1;
  allUsers.forEach((user) => {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    authorSelect.append(option);
  });
}

function updateStats() {
  document.querySelector("#stat-posts").textContent = allPosts.length;
  document.querySelector("#stat-users").textContent = allUsers.length;
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const authorId = authorSelect.value;

  const filteredPosts = allPosts.filter((post) => {
    const matchesTitle = post.title.toLowerCase().includes(query);
    const matchesAuthor =
      authorId === "all" || post.userId === Number(authorId);
    return matchesTitle && matchesAuthor;
  });

  renderPosts(filteredPosts);
}

function resetFilters() {
  searchInput.value = "";
  authorSelect.value = "all";
  renderPosts(allPosts);
}

function toggleFavorite(favButton) {
  const postId = Number(favButton.dataset.favId);

  if (isFavorite(postId)) {
    favoriteIds = favoriteIds.filter((id) => id !== postId);
  } else {
    favoriteIds = [...favoriteIds, postId];
  }
  saveToStorage("favoriteIds", favoriteIds);

  const nowFavorite = isFavorite(postId);
  const icon = favButton.querySelector("i");

  favButton.classList.toggle("active", nowFavorite);
  favButton.setAttribute("aria-pressed", String(nowFavorite));
  icon.classList.toggle("fa-solid", nowFavorite);
  icon.classList.toggle("fa-regular", !nowFavorite);

  favButton.classList.add("pop");
  favButton.addEventListener(
    "animationend",
    () => favButton.classList.remove("pop"),
    { once: true },
  );
}

export async function showPostDetails(postId) {
  hideError();
  toggleLoader(true);
  try {
    const [post, comments] = await Promise.all([
      getPost(postId),
      getComments(postId),
    ]);
    const authorName = findAuthorName(post.userId);

    clearContainer(postDetail);

    const image = document.createElement("img");
    image.className = "detail-image";
    image.src = getPostImageUrl(post.id);
    image.alt = post.title;

    const meta = document.createElement("div");
    meta.className = "post-meta";
    const author = document.createElement("span");
    author.textContent = authorName;
    meta.append(createAvatar(authorName), author);

    const title = document.createElement("h2");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    postDetail.append(image, meta, title, body);

    clearContainer(commentsList);
    comments.forEach((comment) => {
      commentsList.append(createCommentCard(comment));
    });

    showView("details", "posts");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error(error);
    showError("Could not load the post details. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

export async function loadPosts() {
  hideError();
  toggleLoader(true);
  try {
    const [posts, users] = await Promise.all([getPosts(), getUsers()]);
    allPosts = posts;
    allUsers = users;

    populateAuthors();
    updateStats();
    renderPosts(allPosts);
  } catch (error) {
    console.error(error);
    showError("Could not load posts. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

export function handlePostCardClick(event) {
  const favButton = event.target.closest(".fav-btn");
  if (favButton) {
    toggleFavorite(favButton);
    return;
  }

  const detailsButton = event.target.closest("button[data.id]");
  if (detailsButton) {
    showPostDetails(Number(detailsButton.dataset.id));
  }
}

export function initPostEvents() {
  grid.addEventListener("click", handlePostCardClick);

  searchInput.addEventListener("input", applyFilters);
  authorSelect.addEventListener("change", applyFilters);
  clearButton.addEventListener("click", resetFilters);

  document
    .querySelector("#back-btn")
    .addEventListener("click", () => showView("posts"));
}
