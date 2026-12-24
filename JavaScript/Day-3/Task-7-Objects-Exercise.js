// Day 3 workbook — objects, destructuring, rest/spread and immutable student records.
export const course={title:"React Development",duration:"8 weeks",price:12000,level:"Beginner"};
export const {name="Guest",email="",city="Anand"}={name:"Asha",email:"asha@example.com"};
export const sumAll=(...numbers)=>numbers.reduce((sum,n)=>sum+n,0);
export const updateRole=(user,role)=>({...user,role});
export function manageStudents(){const students=[{id:1,name:"Asha",marks:85,address:{city:"Vadodara"}},{id:2,name:"Ravi",marks:68,address:{city:"Surat"}},{id:3,name:"Neha",marks:92,address:{city:"Anand"}}];const cities=students.map(({name,address})=>({name,city:address?.city??"Unknown"}));const highScorers=students.filter(s=>s.marks>=70);const updated=students.map(s=>s.id===2?{...s,marks:s.marks+5}:s);const [{name:firstName,marks:firstMarks}]=students;return {students,cities,highScorers,updated,firstName,firstMarks};}
console.log(sumAll(1,2,3,4),updateRole({name:"Asha",role:"Intern"},"Developer"),manageStudents());
