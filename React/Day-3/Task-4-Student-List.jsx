import React from "react";
const students=[{id:1,name:"Aarav",course:"MERN"},{id:2,name:"Priya",course:"React"},{id:3,name:"Neel",course:"Node"},{id:4,name:"Diya",course:"JavaScript"},{id:5,name:"Kabir",course:"UI"}];
export default function Task4(){return <section><h2>Students ({students.length})</h2><ul>{students.map(s=><li key={s.id}>{s.name} — {s.course}</li>)}</ul></section>;}