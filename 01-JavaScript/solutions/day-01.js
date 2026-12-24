// Day 1 — Fundamentals: variables, types, scope, functions and control flow.
const profile = { name: "Anish", course: "BCA", year: 2026 };
const scores = [82, 74, 91, 68];

function classifyScore(score) {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 50) return "Pass";
  return "Needs improvement";
}

function average(values) {
  if (!values.length) return 0;
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function createStudentSummary(student, marks) {
  const mean = average(marks);
  return {
    name: student.name,
    course: student.course,
    average: Number(mean.toFixed(2)),
    result: classifyScore(mean),
    passed: marks.filter((mark) => mark >= 50).length
  };
}

const multiplier = 2;
const doubled = scores.map((score) => score * multiplier);
console.log("Profile:", profile);
console.log("Doubled scores:", doubled);
console.log("Summary:", createStudentSummary(profile, scores));

// Scope demonstration: the counter is private to this function.
function createCounter(initialValue = 0) {
  let count = initialValue;
  return function increment() {
    count += 1;
    return count;
  };
}
const nextCount = createCounter();
console.log("Closure counter:", nextCount(), nextCount());
