import { getUsers, getUser, getPostsByUser } from "./api.js";
import {
  toggleLoader,
  showError,
  hideError,
  clearContainer,
  createAvatar,
  showView,
} from "./ui.js";
import { createPostCard, handlePostCardClick } from "./posts.js";

const usersGrid = document.querySelector("#users-grid");
const profileInfo = document.querySelector("#profile-info");
const profilePosts = document.querySelector("#profile-posts");

function createUserCard(user) {
  const card = document.createElement("article");
  card.className = "user-card";

  const avatar = createAvatar(user.name, true);

  const name = document.createElement("h3");
  name.textContent = user.name;

  const username = document.createElement("span");
  username.className = "username";
  username.textContent = `@${user.username}`;

  const email = document.createElement("span");
  email.className = "user-email";
  email.textContent = user.email;

  const profileButton = document.createElement("button");
  profileButton.type = "button";
  profileButton.className = "btn";
  profileButton.textContent = "View Profile";
  profileButton.dataset.userId = user.id;

  card.append(avatar, name, username, email, profileButton);
  return card;
}

function createInfoLine(label, value) {
  const line = document.createElement("p");
  line.textContent = `${label}: ${value}`;
  return line;
}

function renderProfile(user, posts) {
  clearContainer(profileInfo);
  clearContainer(profilePosts);

  const details = document.createElement("div");
  details.className = "profile-details";

  const name = document.createElement("h2");
  name.textContent = user.name;

  details.append(
    name,
    createInfoLine("Username", `@${user.username}`),
    createInfoLine("Email", user.email),
    createInfoLine("City", user.address.city),
    createInfoLine("Company", user.company.name),
    createInfoLine("Website", user.website),
  );

  profileInfo.append(createAvatar(user.name, true), details);

  posts.forEach((post) => {
    profilePosts.append(createPostCard(post, user.name));
  });
}

export async function loadUsers() {
  hideError();
  toggleLoader(true);
  try {
    const users = await getUsers();

    clearContainer(usersGrid);
    users.forEach((user) => {
      usersGrid.append(createUserCard(user));
    });
  } catch (error) {
    console.error(error);
    showError("Could not load users. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

async function showUserProfile(userId) {
  hideError();
  toggleLoader(true);
  try {
    // /users/:id and /posts?userId=:id are independent, so fetch together.
    const [user, posts] = await Promise.all([
      getUser(userId),
      getPostsByUser(userId),
    ]);

    renderProfile(user, posts);
    showView("profile", "users");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error(error);
    showError("Could not load the profile. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

export function initUserEvents() {
  // One listener handles every "View Profile" button (event delegation).
  usersGrid.addEventListener("click", (event) => {
    const profileButton = event.target.closest("button[data-user-id]");
    if (profileButton) {
      showUserProfile(Number(profileButton.dataset.userId));
    }
  });

  profilePosts.addEventListener("click", handlePostCardClick);

  document
    .querySelector("#back-profile-btn")
    .addEventListener("click", () => showView("users"));
}
