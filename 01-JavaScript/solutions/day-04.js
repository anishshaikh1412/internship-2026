// Day 4 — Promise composition, async/await, event loop and API errors.
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  return response.json();
}

async function loadDashboard() {
  try {
    const [users, posts] = await Promise.all([
      fetchJson("https://jsonplaceholder.typicode.com/users"),
      fetchJson("https://jsonplaceholder.typicode.com/posts?_limit=5")
    ]);
    return { userCount: users.length, recentPosts: posts };
  } catch (error) {
    console.error("Dashboard request failed:", error.message);
    return null;
  }
}

console.log("sync start");
Promise.resolve().then(() => console.log("promise microtask"));
setTimeout(() => console.log("timer task"), 0);
console.log("sync end");

(async () => {
  const [first, second] = await Promise.all([delay(10, "A"), delay(10, "B")]);
  console.log("Concurrent results:", first, second);
  const dashboard = await loadDashboard();
  if (dashboard) console.log("Dashboard:", dashboard.userCount, dashboard.recentPosts.length);
})();
