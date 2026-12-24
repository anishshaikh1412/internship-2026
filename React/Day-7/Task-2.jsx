import React from "react";import {Link} from "react-router-dom";
export default function Task2(){return <section className="panel"><h2>Task 2 · Route parameters</h2><p>Dynamic routes read values from the URL with useParams.</p><Link to="/items/1">Open item with id 1</Link></section>;}
