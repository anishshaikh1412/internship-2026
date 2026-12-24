import React from "react";
import { Link } from "react-router-dom";

export default function Day07(){return <section className="panel"><h2>Day 07 · React Router</h2><p>Routing concepts include nested layouts, links, route parameters, navigation and a not-found route.</p><p><Link to="/catalogue">Open the integrated catalogue route</Link></p><p><Link to="/items/1">Open a sample parameterized item route</Link></p></section>;}
