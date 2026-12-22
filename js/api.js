const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchData(endpoint) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("API Request Failed:", error);
    throw error;
  }
}

export function getPosts() {
  return fetchData("/posts");
}

export function getUsers() {
  return fetchData("/users");
}

export function getTodos() {
  return fetchData("/todos");
}

export function getUser(userId) {
  return fetchData(`/users/${userId}`);
}

export function getPostsByUser(userId) {
  return fetchData(`/posts?userId=${userId}`);
}

export function getPost(postId) {
  return fetchData(`/posts/${postId}`);
}

export function getComments(postId) {
  return fetchData(`/posts/${postId}/comments`);
}
