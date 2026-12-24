import React, { useState } from "react";

export default function Day04() {
  const [values,setValues] = useState({name:"",email:"",message:""});
  const [errors,setErrors] = useState({});
  const [sent,setSent] = useState(false);
  function submit(e) { e.preventDefault(); const next={}; if(values.name.trim().length<2) next.name="Enter at least two characters."; if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email)) next.email="Enter a valid email."; if(values.message.trim().length<10) next.message="Message must be at least 10 characters."; setErrors(next); if(!Object.keys(next).length){setSent(true);setValues({name:"",email:"",message:""});} }
  return <section className="panel"><h2>Day 04 · Controlled form and validation</h2><form className="form" onSubmit={submit} noValidate>{["name","email"].map(key=><label key={key}>{key}<input type={key==="email"?"email":"text"} value={values[key]} onChange={e=>setValues(v=>({...v,[key]:e.target.value}))}/>{errors[key]&&<small className="error">{errors[key]}</small>}</label>)}<label>Message<textarea value={values.message} onChange={e=>setValues(v=>({...v,message:e.target.value}))}/>{errors.message&&<small className="error">{errors.message}</small>}</label><button className="primary">Submit</button></form>{sent&&<p className="success">Form submitted successfully.</p>}</section>;
}
