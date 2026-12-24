import React from "react";
import {ErrorBoundary} from "./Task-3-Error-Boundary.jsx";
function Feature(){return <section><h3>Feature content</h3><p>Errors inside this feature are isolated by its boundary.</p></section>}
export default function Task5(){return <ErrorBoundary><Feature/></ErrorBoundary>}