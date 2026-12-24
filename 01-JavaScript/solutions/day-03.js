// Day 3 — Objects, nested data, destructuring and immutable updates.
const students = [
  { id: 1, name: "Asha", marks: 86, address: { city: "Vadodara", state: "Gujarat" } },
  { id: 2, name: "Ravi", marks: 63, address: { city: "Anand", state: "Gujarat" } },
  { id: 3, name: "Neha", marks: 92, address: { city: "Surat", state: "Gujarat" } }
];

const cityOf = (student) => student.address?.city ?? "Unknown city";
const passed = students.filter(({ marks }) => marks >= 70);
const updatedStudents = students.map((student) =>
  student.id === 2 ? { ...student, marks: 75, address: { ...student.address } } : student
);
const { name, marks, address: { city = "Anand" } = {} } = students[0];
const sumAll = (...numbers) => numbers.reduce((sum, value) => sum + value, 0);
const course = { title: "React", duration: "6 weeks", price: 1200 };
const updatedCourse = { ...course, level: "Beginner", price: 1500 };

console.log("Cities:", students.map(cityOf));
console.log("Passed:", passed);
console.log("Selected:", { name, marks, city });
console.log("Sum:", sumAll(10, 20, 30));
console.log("Course:", updatedCourse);
console.log("Original Ravi marks remain:", students[1].marks);
console.log("Updated Ravi marks:", updatedStudents[1].marks);
