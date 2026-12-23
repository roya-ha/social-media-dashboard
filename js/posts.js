import { getPosts, getUsers } from "./api.js";
import {
  toggleLoader,
  showError,
  hideError,
  clearContainer,
  createAvatar,
} from "./ui.js";

let allPosts = [];
let allUsers = [];

function getPostImageUrl(postId) {
  return `https://picsum.photos/seed/post-${postId}/600/380`;
}

function createPostCard(post, authorName) {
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

  actions.append(detailsButton);

  card.append(image, meta, title, body, actions);
  return card;
}
