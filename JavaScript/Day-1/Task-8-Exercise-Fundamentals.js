// Day 1 workbook — Section 4 coding exercises and Section 5 mini project.
export const introduceStudent=(name,age,course)=>`Hello, I am ${name}, I am ${age} years old, and I am learning ${course}.`;
export const checkEvenOdd=n=>n%2===0?"Even":"Odd";
export function calculateDiscount(price,percentage){if(!Number.isFinite(price)||!Number.isFinite(percentage)||price<0||percentage<0||percentage>100)return null;return price*(1-percentage/100);}
export function getGrade(marks){if(!Number.isFinite(marks)||marks<0||marks>100)return "Invalid marks";if(marks>=90)return "A";if(marks>=75)return "B";if(marks>=50)return "C";return "Fail";}
export const findStudent=(students,name)=>students.find(s=>s.name.toLowerCase()===name.toLowerCase());
export function studentResultReport(students){const total=students.reduce((sum,s)=>sum+s.marks,0);return {total,average:students.length?total/students.length:null,results:students.map(s=>({...s,result:s.marks>=50?"Pass":"Fail"})),top:students.reduce((best,s)=>!best||s.marks>best.marks?s:best,undefined)};}
const students=[{name:"Asha",marks:82},{name:"Ravi",marks:67},{name:"Neha",marks:91},{name:"Imran",marks:48},{name:"Meera",marks:74}];
console.log(introduceStudent("Asha",21,"MERN Stack"),checkEvenOdd(7),calculateDiscount(100,10),getGrade(90),findStudent(students,"Neha"),studentResultReport(students));
