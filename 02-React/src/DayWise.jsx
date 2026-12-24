import React from "react";
import Day01 from "./days/Day01.jsx";
import Day02 from "./days/Day02.jsx";
import Day03 from "./days/Day03.jsx";
import Day04 from "./days/Day04.jsx";
import Day05 from "./days/Day05.jsx";
import Day06 from "./days/Day06.jsx";
import Day07 from "./days/Day07.jsx";
import Day08 from "./days/Day08.jsx";
import Day09 from "./days/Day09.jsx";
import Day10 from "./days/Day10.jsx";
import Day11 from "./days/Day11.jsx";

export default function DayWise(){
  const lessons=[Day01,Day02,Day03,Day04,Day05,Day06,Day07,Day08,Day09,Day10,Day11];
  return <><section className="page-heading"><p className="eyebrow">REACT · DAYS 01–11</p><h1>Day-wise practice files</h1><p>Each lesson is maintained in its own JSX module under src/days/.</p></section><div className="lab-grid">{lessons.map((Lesson,index)=><Lesson key={index}/>)}</div></>;
}
