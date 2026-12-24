import React from "react";
import { Link, Outlet, Route, Routes, useParams } from "react-router-dom";

function Details(){const {id}=useParams();return <section className="panel"><h3>Route parameter: {id}</h3><Link to="/day07">Back to Day 07</Link></section>;}
function Overview(){return <section className="panel"><h2>Day 07 · React Router</h2><p>Nested routes, route parameters, links and fallback pages.</p><Link to="item/101">Open sample route parameter</Link><Outlet/></section>;}
export default function Day07(){return <Routes><Route path="/" element={<Overview/>}/><Route path="item/:id" element={<Details/>}/><Route path="*" element={<p>Route not found.</p>}/></Routes>;}
