import React,{useState} from "react";
export default function Task1(){const [visible,setVisible]=useState(true);return <section className="panel"><h2>Task 1 · Conditional rendering</h2><button className="secondary" onClick={()=>setVisible(v=>!v)}>{visible?"Hide message":"Show message"}</button>{visible&&<p className="notice">This message is conditionally rendered.</p>}</section>;}
