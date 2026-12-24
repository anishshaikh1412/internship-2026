import React, { createContext, useContext, useReducer } from "react";

const CartContext=createContext(null);
function reducer(state,action){if(action.type==="add")return [...state,action.item];if(action.type==="remove")return state.filter((_,i)=>i!==action.index);return state;}
function CartContents(){const [cart,dispatch]=useContext(CartContext);return <section className="panel"><h2>Day 10 · Context and useReducer</h2><button className="primary" onClick={()=>dispatch({type:"add",item:"Sample product"})}>Add sample item</button><ul className="plain-list">{cart.map((item,i)=><li key={i}>{item}<button className="text-button" onClick={()=>dispatch({type:"remove",index:i})}>Remove</button></li>)}</ul></section>;}
export default function Day10(){const value=useReducer(reducer,[]);return <CartContext.Provider value={value}><CartContents/></CartContext.Provider>;}
