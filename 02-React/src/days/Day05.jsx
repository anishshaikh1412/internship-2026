import React, { useEffect, useState } from "react";

export default function Day05() {
  const [tasks,setTasks] = useState(() => { try{return JSON.parse(localStorage.getItem("react-day5-tasks")||"[]");}catch{return [];} });
  const [text,setText] = useState("");
  useEffect(()=>{localStorage.setItem("react-day5-tasks",JSON.stringify(tasks));},[tasks]);
  function add(e){e.preventDefault();if(!text.trim())return;setTasks(old=>[...old,{id:crypto.randomUUID(),text:text.trim(),done:false}]);setText("");}
  return <section className="panel"><h2>Day 05 · Lifting state and localStorage</h2><form className="inline-form" onSubmit={add}><input value={text} onChange={e=>setText(e.target.value)} placeholder="Add a task"/><button className="primary">Add</button></form><ul className="plain-list">{tasks.map(t=><li key={t.id}><label><input type="checkbox" checked={t.done} onChange={()=>setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x))}/>{t.text}</label><button className="text-button" onClick={()=>setTasks(old=>old.filter(x=>x.id!==t.id))}>Delete</button></li>)}</ul></section>;
}
