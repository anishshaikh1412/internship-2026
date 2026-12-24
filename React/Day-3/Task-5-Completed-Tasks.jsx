import React from "react";
const tasks=[{id:1,title:"Read JSX",completed:true},{id:2,title:"Build form",completed:false},{id:3,title:"Practice props",completed:true}];
export default function Task5(){const done=tasks.filter(t=>t.completed);return <section><h2>Completed tasks</h2>{done.length?<ul>{done.map(t=><li key={t.id}>{t.title}</li>)}</ul>:<p>No completed tasks</p>}</section>;}