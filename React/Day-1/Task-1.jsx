import React from "react";

// Task 1: Build a reusable profile card using JSX and expressions.
export default function Task1() {
  const learner = { name: "Aarav Patel", role: "Frontend Intern", location: "Vadodara", skills: ["HTML", "CSS", "JavaScript"] };
  return <section className="panel"><h2>Task 1 · JSX profile card</h2><article className="profile-card"><div className="avatar">{learner.name.charAt(0)}</div><div><h3>{learner.name}</h3><p>{learner.role} · {learner.location}</p><ul>{learner.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div></article></section>;
}
