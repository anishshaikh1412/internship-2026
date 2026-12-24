import React, { createContext, memo, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useFetch, usePrevious, useWindowWidth } from "./hooks.js";
import DayWise from "./DayWise.jsx";

const products = [
  { id: 1, title: "Mechanical Keyboard", category: "Accessories", price: 2499, description: "A compact mechanical keyboard for focused work." },
  { id: 2, title: "Wireless Mouse", category: "Accessories", price: 899, description: "An ergonomic wireless mouse with precise tracking." },
  { id: 3, title: "Full HD Monitor", category: "Displays", price: 10999, description: "A crisp 24-inch display for everyday productivity." },
  { id: 4, title: "USB-C Hub", category: "Accessories", price: 1599, description: "Extra ports for a modern laptop setup." },
  { id: 5, title: "Laptop Stand", category: "Workspace", price: 1299, description: "An adjustable stand for a more comfortable desk." },
  { id: 6, title: "Webcam", category: "Workspace", price: 3299, description: "A clear webcam for calls and remote collaboration." },
  { id: 7, title: "Desk Lamp", category: "Workspace", price: 999, description: "Soft adjustable lighting for a desk." },
  { id: 8, title: "Portable SSD", category: "Storage", price: 4999, description: "Fast external storage for project files." }
];

const CartContext = createContext(null);
function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const found = state.find((item) => item.id === action.product.id);
      return found ? state.map((item) => item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...state, { ...action.product, quantity: 1 }];
    }
    case "remove": return state.filter((item) => item.id !== action.id);
    case "quantity": return state.map((item) => item.id === action.id ? { ...item, quantity: Math.max(1, item.quantity + action.delta) } : item);
    case "clear": return [];
    default: return state;
  }
}
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    try { return JSON.parse(localStorage.getItem("internship-cart") || "[]"); } catch { return []; }
  });
  useEffect(() => { localStorage.setItem("internship-cart", JSON.stringify(cart)); }, [cart]);
  const value = useMemo(() => ({ cart, dispatch, total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) }), [cart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
function useCart() { const value = useContext(CartContext); if (!value) throw new Error("useCart must be used inside CartProvider"); return value; }

function Layout() {
  const { cart } = useCart();
  return <><header className="topbar"><Link className="brand" to="/">Internship Lab<span>2026</span></Link><nav><NavLink end to="/">Overview</NavLink><NavLink to="/catalogue">Catalogue</NavLink><NavLink to="/contact">Contact</NavLink><NavLink to="/day-wise">Day-wise files</NavLink></nav><span className="cart-count">Cart · {cart.reduce((n, item) => n + item.quantity, 0)}</span></header><main className="container"><Outlet /></main><footer className="footer">Built with React · Days 1–11 learning workspace</footer></>;
}
function Home() {
  return <><section className="hero"><p className="eyebrow">FULL-STACK INTERNSHIP · DAYS 01—11</p><h1>Learn it. Build it.<br/><em>Understand it.</em></h1><p className="lead">A working React lab that brings the first eleven learning days together: fundamentals, state, forms, APIs, routing, search, Context, reducers and custom hooks.</p><Link className="primary" to="/catalogue">Explore catalogue <span>→</span></Link></section><section className="day-grid">{[
    ["01","React fundamentals","JSX, components and props"],["02","State & effects","Counter, timer and cleanup"],["03","Rendering","Conditional UI and lists"],["04","Forms","Controlled fields and validation"],["05","State & storage","Lifting state and persistent tasks"],["06","API fetching","Loading, errors and cancellation"],["07","Routing","Layouts, params and 404"],["08","Responsive styling","Utility-first layout and CSS tokens"],["09","Catalogue controls","Search, sort and pagination"],["10","Context & reducer","Shared cart state"],["11","Hooks & performance","Custom hooks and memoized rows"]
  ].map(([n,title,desc]) => <Link className="day-card" key={n} to={n === "07" ? "/catalogue" : n === "10" ? "/cart" : n === "06" ? "/api-lab" : n === "09" ? "/catalogue" : "/labs"}><b>{n}</b><div><strong>{title}</strong><small>{desc}</small></div><span>↗</span></Link>)}</section></>;
}
function ProfileCard({ name, role, location }) { return <article className="profile-card"><div className="avatar">{name.slice(0,1)}</div><div><h3>{name}</h3><p>{role} · {location}</p></div></article>; }
function CounterLab() {
  const [count, setCount] = useState(0); const [step, setStep] = useState(1); const [visible, setVisible] = useState(false); const [name, setName] = useState("");
  useEffect(() => { document.title = `Counter ${count} · Internship Lab`; return () => { document.title = "React Internship Lab"; }; }, [count]);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000); return () => window.clearInterval(timer); }, []);
  return <section className="panel"><h2>Day 02 · State and effects</h2><div className="counter"><button onClick={() => setCount((c) => Math.max(0, c-step))}>−</button><strong>{count}</strong><button onClick={() => setCount((c) => c+step)}>+</button></div><label>Step <input type="number" min="1" value={step} onChange={(e) => setStep(Math.max(1, Number(e.target.value) || 1))}/></label><button className="secondary" onClick={() => setCount(0)}>Reset</button><p>Mounted for {seconds}s. Timer is cleaned up on unmount.</p><label>Your name <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type here"/></label><p>{name.trim() || "Please enter your name"} · {name.length} characters</p><button className="secondary" onClick={() => setVisible((v) => !v)}>{visible ? "Hide message" : "Show message"}</button>{visible && <p className="notice">State controls whether this message is rendered.</p>}</section>;
}
function RenderLab() {
  const [show, setShow] = useState(true); const [filter, setFilter] = useState("All");
  const people = [{id:1,name:"Asha",status:"Active"},{id:2,name:"Ravi",status:"Away"},{id:3,name:"Neha",status:"Active"}];
  const visible = people.filter((p) => filter === "All" || p.status === filter);
  return <section className="panel"><h2>Day 03 · Conditional and list rendering</h2><button className="secondary" onClick={() => setShow((v) => !v)}>{show ? "Hide team" : "Show team"}</button><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option><option>Active</option><option>Away</option></select>{show ? <ul className="plain-list">{visible.map((person) => <li key={person.id}><span>{person.name}</span><small className="pill">{person.status}</small></li>)}</ul> : <p>Team list is hidden.</p>}{visible.length === 0 && <p>No members match this filter.</p>}</section>;
}
function ContactForm() {
  const [values, setValues] = useState({name:"",email:"",message:""}); const [errors, setErrors] = useState({}); const [sent, setSent] = useState(false);
  function submit(event) { event.preventDefault(); const next = {}; if (values.name.trim().length < 2) next.name = "Enter at least two characters."; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email."; if (values.message.trim().length < 10) next.message = "Message must be at least 10 characters."; setErrors(next); if (!Object.keys(next).length) { setSent(true); setValues({name:"",email:"",message:""}); } }
  return <section className="panel"><h2>Day 04 · Controlled contact form</h2><form className="form" onSubmit={submit} noValidate>{[["name","Name","text"],["email","Email","email"]].map(([key,label,type])=><label key={key}>{label}<input type={type} value={values[key]} onChange={(e)=>setValues((v)=>({...v,[key]:e.target.value}))} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined}/>{errors[key] && <small id={`${key}-error`} className="error">{errors[key]}</small>}</label>)}<label>Message<textarea value={values.message} onChange={(e)=>setValues((v)=>({...v,message:e.target.value}))}/>{errors.message && <small className="error">{errors.message}</small>}</label><button className="primary">Send message</button></form>{sent && <p className="success" role="status">Thanks! Your message passed client-side validation.</p>}<p className="muted">A real application must repeat validation on the server.</p></section>;
}
function TaskManager() {
  const [tasks,setTasks] = useState(() => { try { return JSON.parse(localStorage.getItem("react-day5-tasks") || "[]"); } catch { return []; } });
  const [text,setText] = useState("");
  useEffect(()=>{localStorage.setItem("react-day5-tasks",JSON.stringify(tasks));},[tasks]);
  function add(event){event.preventDefault();if(!text.trim())return;setTasks((old)=>[...old,{id:crypto.randomUUID(),text:text.trim(),done:false}]);setText("");}
  return <section className="panel"><h2>Day 05 · Persistent task manager</h2><form className="inline-form" onSubmit={add}><input aria-label="New task" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Add a task"/><button className="primary">Add</button></form><ul className="plain-list">{tasks.map((task)=><li key={task.id}><label className={task.done?"completed":""}><input type="checkbox" checked={task.done} onChange={()=>setTasks((old)=>old.map((t)=>t.id===task.id?{...t,done:!t.done}:t))}/>{task.text}</label><button className="text-button" onClick={()=>setTasks((old)=>old.filter((t)=>t.id!==task.id))}>Delete</button></li>)}</ul><p className="muted">{tasks.length} saved tasks · localStorage is demo-only browser persistence.</p></section>;
}
function ApiLab() {
  const [query,setQuery] = useState("octocat"); const [submitted,setSubmitted] = useState("");
  const {data,loading,error,refetch} = useFetch(submitted ? `https://api.github.com/search/users?q=${encodeURIComponent(submitted)}&per_page=5` : "", {skip:!submitted,transform:(result)=>result.items ?? []});
  return <section className="panel"><h2>Day 06 · API explorer</h2><form className="inline-form" onSubmit={(e)=>{e.preventDefault();setSubmitted(query.trim());}}><input aria-label="GitHub search" value={query} onChange={(e)=>setQuery(e.target.value)} minLength="2"/><button className="primary">Search</button></form>{loading && <p>Loading users…</p>}{error && <p className="error">{error} <button className="text-button" onClick={refetch}>Retry</button></p>}{data && !loading && (data.length ? <ul className="plain-list">{data.map((user)=><li key={user.id}><a href={user.html_url} target="_blank" rel="noreferrer">{user.login}</a><small>GitHub user · {user.id}</small></li>)}</ul> : <p>No users found.</p>)}</section>;
}
function Catalogue() {
  const [params,setParams] = useSearchParams(); const search = params.get("search") || ""; const category = params.get("category") || "All"; const sort = params.get("sort") || "title"; const page = Math.max(1,Number(params.get("page") || 1));
  const [pageSize] = useState(4);
  const filtered = useMemo(()=>products.filter((p)=>(p.title.toLowerCase().includes(search.toLowerCase()))&&(category==="All"||p.category===category)).sort((a,b)=>sort==="price" ? a.price-b.price : a.title.localeCompare(b.title)),[search,category,sort]);
  const pageCount = Math.max(1,Math.ceil(filtered.length/pageSize)); const currentPage = Math.min(page,pageCount); const shown = filtered.slice((currentPage-1)*pageSize,currentPage*pageSize);
  function update(key,value){const next=new URLSearchParams(params);if(value)next.set(key,String(value));else next.delete(key);if(key!=="page")next.delete("page");setParams(next);}
  const {dispatch} = useCart();
  return <><section className="page-heading"><p className="eyebrow">DAY 07–09 · ROUTING + CATALOGUE</p><h1>Product catalogue</h1><p>Search state lives in the URL, so it survives refresh and can be shared.</p></section><section className="toolbar"><input aria-label="Search products" placeholder="Search products…" value={search} onChange={(e)=>update("search",e.target.value)}/><select aria-label="Category" value={category} onChange={(e)=>update("category",e.target.value)}>{["All",...new Set(products.map((p)=>p.category))].map((c)=><option key={c}>{c}</option>)}</select><select aria-label="Sort products" value={sort} onChange={(e)=>update("sort",e.target.value)}><option value="title">Name A–Z</option><option value="price">Price low–high</option></select></section><section className="product-grid">{shown.map((product)=><article className="product-card" key={product.id}><div className="product-art">{String(product.id).padStart(2,"0")}</div><p className="eyebrow">{product.category}</p><h3><Link to={`/items/${product.id}`}>{product.title}</Link></h3><p>₹{product.price.toLocaleString("en-IN")}</p><button className="secondary" onClick={()=>dispatch({type:"add",product})}>Add to cart</button></article>)}</section>{!shown.length && <p className="panel">No products match the current filters.</p>}<div className="pagination"><button disabled={currentPage===1} onClick={()=>update("page",currentPage-1)}>Previous</button><span>Page {currentPage} of {pageCount}</span><button disabled={currentPage===pageCount} onClick={()=>update("page",currentPage+1)}>Next</button></div></>;
}
function ItemDetails() { const {id}=useParams(); const product=products.find((p)=>p.id===Number(id)); const navigate=useNavigate(); useEffect(()=>{document.title=product?product.title:"Not found";return()=>{document.title="React Internship Lab";};},[product]); if(!product)return <section className="panel"><h2>Not found</h2><Link to="/catalogue">Back to catalogue</Link></section>; return <section className="panel"><p className="eyebrow">ITEM DETAILS · #{product.id}</p><h1>{product.title}</h1><p>{product.description}</p><h2>₹{product.price.toLocaleString("en-IN")}</h2><div className="inline-form"><button className="secondary" onClick={()=>navigate(-1)}>Back</button><Link className="primary" to="/catalogue">All products</Link></div></section>; }
function CartPage(){const {cart,dispatch,total}=useCart();return <section className="panel"><p className="eyebrow">DAY 10 · CONTEXT + REDUCER</p><h1>Your cart</h1>{cart.length===0?<p>Your cart is empty. <Link to="/catalogue">Browse products</Link></p>:<><ul className="plain-list">{cart.map((item)=><li key={item.id}><div><strong>{item.title}</strong><small>₹{item.price.toLocaleString("en-IN")}</small></div><div className="quantity"><button onClick={()=>dispatch({type:"quantity",id:item.id,delta:-1})}>−</button>{item.quantity}<button onClick={()=>dispatch({type:"quantity",id:item.id,delta:1})}>+</button><button className="text-button" onClick={()=>dispatch({type:"remove",id:item.id})}>Remove</button></div></li>)}</ul><h2>Total ₹{total.toLocaleString("en-IN")}</h2><button className="secondary" onClick={()=>dispatch({type:"clear"})}>Clear cart</button></>}</section>;}
const MemoRow=memo(function MemoRow({item,onToggle}){return <li><span>{item.label}</span><button className="text-button" onClick={()=>onToggle(item.id)}>Toggle</button><small>renders when its props change</small></li>;});
function HooksLab(){const [count,setCount]=useState(0);const previous=usePrevious(count);const width=useWindowWidth();const [query,setQuery]=useState("");const [done,setDone]=useState([]);const rows=useMemo(()=>Array.from({length:500},(_,i)=>({id:i,label:`Performance row ${i+1}`})).filter((item)=>item.label.toLowerCase().includes(query.toLowerCase())),[query]);const toggle=useCallback((id)=>setDone((old)=>old.includes(id)?old.filter((x)=>x!==id):[...old,id]),[]);const device=width<600?"Mobile":width<1024?"Tablet":"Desktop";return <section className="panel"><p className="eyebrow">DAY 11 · CUSTOM HOOKS + PERFORMANCE</p><h2>Hooks lab</h2><div className="counter"><button onClick={()=>setCount((c)=>c-1)}>−</button><strong>{count}</strong><button onClick={()=>setCount((c)=>c+1)}>+</button></div><p>Previous value: {previous ?? "—"}</p><p>Viewport: {width}px · {device}</p><label>Filter 500 memoized rows <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search rows"/></label><p>{rows.length} rows shown · {done.length} toggled</p><ul className="plain-list compact">{rows.slice(0,30).map((item)=><MemoRow key={item.id} item={item} onToggle={toggle}/>)}</ul><small className="muted">The list is filtered with useMemo, row rendering uses memo, and the callback is stabilized with useCallback. Profiler screenshots/measurements must be captured locally in React DevTools.</small></section>;}
function Labs(){return <><section className="page-heading"><p className="eyebrow">DAYS 01–06 + 11</p><h1>Interactive practice labs</h1><p>Small working exercises with controlled state, cleanup, validation and reusable hooks.</p></section><div className="lab-grid"><ProfileCard name="Anish Shaikh" role="BCA · Full-stack learner" location="Vadodara"/><CounterLab/><RenderLab/><ContactForm/><TaskManager/><HooksLab/></div></>;}
function ContactPage(){const [sent,setSent]=useState(false);const navigate=useNavigate();return <section className="panel"><h1>Contact</h1><p>Contact form validation is demonstrated in the Labs page.</p><button className="primary" onClick={()=>{setSent(true);navigate("/",{state:{message:"Thanks for exploring the internship lab."}});}}>Return home</button>{sent&&<p role="status">Submitted</p>}</section>;}
function NotFound(){return <section className="panel"><p className="eyebrow">404</p><h1>Page not found</h1><Link to="/">Return to overview</Link></section>;}
export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="catalogue" element={<Catalogue/>}/><Route path="items/:id" element={<ItemDetails/>}/><Route path="cart" element={<CartPage/>}/><Route path="labs" element={<Labs/>}/><Route path="api-lab" element={<ApiLab/>}/><Route path="contact" element={<ContactPage/>}/><Route path="day-wise" element={<DayWise/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>;}