import React from "react";
import {BrowserRouter,Link,Route,Routes,useSearchParams} from "react-router-dom";
function SearchPage(){const [params,setParams]=useSearchParams();return <><input value={params.get("q")||""} onChange={e=>setParams(e.target.value?{q:e.target.value}:{})} placeholder="Search term"/><p>URL query: {params.get("q")||"empty"}</p></>}
export default function Task2(){return <section className="panel"><h2>Keep search state in URL</h2><BrowserRouter><Link to="/">Reset route</Link><Routes><Route path="/" element={<SearchPage/>}/></Routes></BrowserRouter></section>}