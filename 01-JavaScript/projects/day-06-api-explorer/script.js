const form = document.querySelector("#search-form");
const queryInput = document.querySelector("#query");
const statusNode = document.querySelector("#status");
const resultsNode = document.querySelector("#results");
let activeController = null;

async function searchUsers(query, signal) {
  const response = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=10`, { signal, headers: { Accept: "application/vnd.github+json" } });
  if (!response.ok) throw new Error(response.status === 403 ? "GitHub API rate limit reached. Try again later." : `Request failed: HTTP ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload.items)) throw new Error("Unexpected API response.");
  return payload.items;
}
function renderUsers(users) {
  resultsNode.replaceChildren();
  users.forEach((user) => {
    const card = document.createElement("article"); card.className = "user";
    const avatar = document.createElement("img"); avatar.src = user.avatar_url; avatar.alt = "";
    const details = document.createElement("div");
    const link = document.createElement("a"); link.href = user.html_url; link.target = "_blank"; link.rel = "noreferrer"; link.textContent = user.login;
    const meta = document.createElement("p"); meta.textContent = `ID: ${user.id}`;
    details.append(link, meta); card.append(avatar, details); resultsNode.append(card);
  });
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = queryInput.value.trim();
  if (query.length < 2) { statusNode.textContent = "Enter at least two characters."; return; }
  activeController?.abort();
  activeController = new AbortController();
  statusNode.textContent = "Loading users…"; resultsNode.replaceChildren();
  try {
    const users = await searchUsers(query, activeController.signal);
    renderUsers(users);
    statusNode.textContent = users.length ? `Found ${users.length} users.` : "No users matched that search.";
  } catch (error) {
    if (error.name === "AbortError") return;
    statusNode.textContent = error.message || "Unable to load users. Check your connection.";
  } finally {
    if (!activeController.signal.aborted && statusNode.textContent === "Loading users…") statusNode.textContent = "";
  }
});