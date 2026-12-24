import React,{useState} from "react";
export default function Task1(){const [name,setName]=useState("");return <section className="panel"><h2>Task 1 · Controlled input</h2><label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Type your name"/></label><p>Preview: {name||"Your name appears here"}</p></section>;}
