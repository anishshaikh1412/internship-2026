// Day 2 workbook — closure, callbacks, array methods and student result processor.
export function createStepTwoCounter(){let count=0;return()=>count+=2;}
export const calculate=(a,b,operation)=>operation(a,b);
export const add=(a,b)=>a+b, subtract=(a,b)=>a-b, multiply=(a,b)=>a*b;
export const addGST=prices=>prices.map(price=>Number((price*1.18).toFixed(2)));
export const activeUsers=users=>users.filter(user=>user.active);
export function processResults(students){students.forEach(({name,marks})=>console.log(name,marks));const passed=students.filter(s=>s.marks>=50);const names=passed.map(s=>s.name);const findById=id=>students.find(s=>s.id===id);let runs=0;const track=fn=>(...args)=>{runs++;return fn(...args);};return {passed,names,findById,process:track(list=>list.filter(s=>s.marks>=50)),getRunCount:()=>runs};}
const counter=createStepTwoCounter();console.log(counter(),counter(),calculate(4,5,multiply),addGST([100,200]));
