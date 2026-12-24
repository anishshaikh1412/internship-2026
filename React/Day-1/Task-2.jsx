import React from "react";
function Badge({children}){return <span className="pill">{children}</span>;}
function LearnerCard({name,skills}){return <article className="product-card"><h3>{name}</h3><div>{skills.map(skill=><Badge key={skill}>{skill}</Badge>)}</div></article>;}
export default function Task2(){return <section className="panel"><h2>Task 2 · Components, props and composition</h2><LearnerCard name="Frontend learner" skills={["JSX","Components","Props"]}/></section>;}
