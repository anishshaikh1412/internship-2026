// Day 5 workbook — browser task manager. Include Task-8.html and Task-8.css in this folder.
const STORAGE_KEY="internship-day5-tasks";
export function getCity(user){return user?.address?.city??"Unknown city";}
export const productsToJSON=products=>JSON.stringify(products);
export const productsFromJSON=json=>JSON.parse(json);
export const totalCost=products=>products.reduce((sum,p)=>sum+p.price*p.quantity,0);
export function loadTasks(){try{const parsed=JSON.parse(localStorage.getItem(STORAGE_KEY)??"[]");return Array.isArray(parsed)?parsed:[];}catch{return [];}}
export function saveTasks(tasks){localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks));}
export function createTaskManager(){let tasks=loadTasks();return {all:()=>[...tasks],add(title){if(!title.trim())return;tasks=[...tasks,{id:crypto.randomUUID(),title:title.trim(),completed:false}];saveTasks(tasks);},toggle(id){tasks=tasks.map(t=>t.id===id?{...t,completed:!t.completed}:t);saveTasks(tasks);},remove(id){tasks=tasks.filter(t=>t.id!==id);saveTasks(tasks);}};}
