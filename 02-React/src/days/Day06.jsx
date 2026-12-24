import React, { useState } from "react";
import { useFetch } from "../hooks.js";

export default function Day06() {
  const [query,setQuery] = useState("octocat");
  const [submitted,setSubmitted] = useState("");
  const {data,loading,error,refetch} = useFetch(submitted ? `https://api.github.com/search/users?q=${encodeURIComponent(submitted)}&per_page=5` : "", {skip:!submitted,transform:r=>r.items??[]});
  return <section className="panel"><h2>Day 06 · API fetching</h2><form className="inline-form" onSubmit={e=>{e.preventDefault();setSubmitted(query.trim());}}><input value={query} onChange={e=>setQuery(e.target.value)}/><button className="primary">Search</button></form>{loading&&<p>Loading…</p>}{error&&<p className="error">{error} <button className="text-button" onClick={refetch}>Retry</button></p>}{data&&!loading&&(data.length?<ul className="plain-list">{data.map(u=><li key={u.id}><a href={u.html_url} target="_blank" rel="noreferrer">{u.login}</a></li>)}</ul>:<p>No users found.</p>)}</section>;
}
