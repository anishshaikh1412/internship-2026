import React, { useState } from "react";

export default function Day03() {
  const [show, setShow] = useState(true);
  const [filter, setFilter] = useState("All");
  const people = [{id:1,name:"Asha",status:"Active"},{id:2,name:"Ravi",status:"Away"},{id:3,name:"Neha",status:"Active"}];
  const visible = people.filter(p => filter === "All" || p.status === filter);
  return <section className="panel"><h2>Day 03 · Conditional and list rendering</h2><button className="secondary" onClick={() => setShow(v => !v)}>{show ? "Hide team" : "Show team"}</button><select value={filter} onChange={e => setFilter(e.target.value)}><option>All</option><option>Active</option><option>Away</option></select>{show ? <ul className="plain-list">{visible.map(p => <li key={p.id}>{p.name}<small className="pill">{p.status}</small></li>)}</ul> : <p>Team list is hidden.</p>}{!visible.length && <p>No members match this filter.</p>}</section>;
}
