// Day 6 — student data transformations and reusable API request logic.
const students = [
  { id: 1, name: "Asha", marks: 82, city: "Vadodara" },
  { id: 2, name: "Ravi", marks: 47, city: "Anand" },
  { id: 3, name: "Neha", marks: 91, city: "Surat" },
  { id: 4, name: "Kabir", marks: 66 },
  { id: 5, name: "Meera", marks: 74, city: "Rajkot" }
];

const names = students.map(({ name }) => name);
const passed = students.filter(({ marks }) => marks >= 50);
const selected = students.find(({ id }) => id === 3);
const totalMarks = students.reduce((total, student) => total + student.marks, 0);
const ranked = [...students].sort((a, b) => b.marks - a.marks);
const improved = students.map((student) => student.id === 2 ? { ...student, marks: 55 } : student);
console.table(students.map(({ name, marks, city }) => ({ name, marks, city: city ?? "Unknown" })));
console.log({ names, passed, selected, average: totalMarks / students.length, ranked, originalRavi: students[1].marks, improvedRavi: improved[1].marks });

async function requestJson(url, { signal } = {}) {
  const response = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}
async function searchGithubUsers(query, signal) {
  const data = await requestJson(`https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=5`, { signal });
  return data.items ?? [];
}
if (typeof module !== "undefined") module.exports = { requestJson, searchGithubUsers };
