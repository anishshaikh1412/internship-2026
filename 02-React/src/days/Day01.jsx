import React from "react";

export default function Day01() {
  function ProfileCard({ name, role, location }) {
    return <article className="profile-card"><div className="avatar">{name.slice(0, 1)}</div><div><h3>{name}</h3><p>{role} · {location}</p></div></article>;
  }
  return <section className="panel"><h2>Day 01 · React fundamentals</h2><p>JSX, functional components, props and component composition.</p><ProfileCard name="Anish Shaikh" role="BCA · Full-stack learner" location="Vadodara" /></section>;
}
