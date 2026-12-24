import React from "react";
import D1T1 from "../Day-1/Task-1.jsx"; import D1T2 from "../Day-1/Task-2.jsx";
import D2T1 from "../Day-2/Task-1.jsx"; import D2T2 from "../Day-2/Task-2.jsx";
import D3T1 from "../Day-3/Task-1.jsx"; import D3T2 from "../Day-3/Task-2.jsx";
import D4T1 from "../Day-4/Task-1.jsx"; import D4T2 from "../Day-4/Task-2.jsx";
import D5T1 from "../Day-5/Task-1.jsx"; import D5T2 from "../Day-5/Task-2.jsx";
import D6T1 from "../Day-6/Task-1.jsx"; import D6T2 from "../Day-6/Task-2.jsx";
import D7T1 from "../Day-7/Task-1.jsx"; import D7T2 from "../Day-7/Task-2.jsx";
import D8T1 from "../Day-8/Task-1.jsx"; import D8T2 from "../Day-8/Task-2.jsx";
import D9T1 from "../Day-9/Task-1.jsx"; import D9T2 from "../Day-9/Task-2.jsx";
import D10T1 from "../Day-10/Task-1.jsx"; import D10T2 from "../Day-10/Task-2.jsx";
import D11T1 from "../Day-11/Task-1.jsx"; import D11T2 from "../Day-11/Task-2.jsx";
const days=[["Day 1 · React fundamentals",D1T1,D1T2],["Day 2 · State and effects",D2T1,D2T2],["Day 3 · Conditional and list rendering",D3T1,D3T2],["Day 4 · Forms and validation",D4T1,D4T2],["Day 5 · State and browser storage",D5T1,D5T2],["Day 6 · API fetching",D6T1,D6T2],["Day 7 · Routing",D7T1,D7T2],["Day 8 · Responsive styling",D8T1,D8T2],["Day 9 · Search and sorting",D9T1,D9T2],["Day 10 · Context and reducer",D10T1,D10T2],["Day 11 · Hooks and performance",D11T1,D11T2]];
export default function DayWise(){return <><section className="page-heading"><p className="eyebrow">REACT · DAYS 01–11</p><h1>Separate day and task files</h1><p>Every day has independent Task-1.jsx and Task-2.jsx components.</p></section>{days.map(([title,Task1,Task2])=><section className="lab-grid" key={title}><h2>{title}</h2><Task1/><Task2/></section>)}</>;}
