const STORAGE_KEY = "internship-day5-tasks";
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const status = document.querySelector("#status");
const count = document.querySelector("#task-count");
let tasks = loadTasks();

function loadTasks() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((task) => task && typeof task.id === "string" && typeof task.text === "string") : [];
  } catch {
    status.textContent = "Saved data was invalid; starting with an empty list.";
    return [];
  }
}
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function renderTasks() {
  list.replaceChildren();
  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task ${task.completed ? "done" : ""}`;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"; checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} complete`);
    checkbox.addEventListener("change", () => {
      tasks = tasks.map((entry) => entry.id === task.id ? { ...entry, completed: checkbox.checked } : entry);
      saveTasks(); renderTasks();
    });
    const label = document.createElement("span"); label.textContent = task.text;
    const remove = document.createElement("button"); remove.type = "button"; remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${task.text}`);
    remove.addEventListener("click", () => { tasks = tasks.filter((entry) => entry.id !== task.id); saveTasks(); renderTasks(); });
    item.append(checkbox, label, remove); list.append(item);
  });
  count.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"} · ${tasks.filter((task) => task.completed).length} completed`;
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks = [...tasks, { id: crypto.randomUUID(), text, completed: false }];
  saveTasks(); renderTasks(); input.value = ""; input.focus(); status.textContent = "Task added.";
});
document.querySelector("#clear-completed").addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed); saveTasks(); renderTasks(); status.textContent = "Completed tasks cleared.";
});
renderTasks();