import React from "react";

// Task 2: Practice component composition, props, defaults and list rendering.
function SkillBadge({ children }) { return <span className="pill">{children}</span>; }
function LearnerCard({ name, level = "Beginner", skills = [] }) {
  return <article className="product-card"><h3>{name}</h3><p>Level: {level}</p><div>{skills.map(skill => <SkillBadge key={skill}>{skill}</SkillBadge>)}</div></article>;
}
export default function Task2() {
  const learners = [{ name: "Frontend Learner", level: "Beginner", skills: ["JSX", "Components", "Props"] }, { name: "React Trainee", level: "Intermediate", skills: ["State", "Events"] }];
  return <section className="panel"><h2>Task 2 · Components and props</h2><div className="cards">{learners.map(learner => <LearnerCard key={learner.name} {...learner} />)}</div></section>;
}
