import React, { useEffect, useState } from "react";

export default function Day02() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setSeconds(s => s + 1), 1000); return () => window.clearInterval(timer); }, []);
  return <section className="panel"><h2>Day 02 · State and effects</h2><div className="counter"><button onClick={() => setCount(c => Math.max(0, c-step))}>−</button><strong>{count}</strong><button onClick={() => setCount(c => c+step)}>+</button></div><label>Step <input type="number" min="1" value={step} onChange={e => setStep(Math.max(1, Number(e.target.value) || 1))}/></label><button className="secondary" onClick={() => setCount(0)}>Reset</button><p>Mounted for {seconds}s. Interval is cleaned up on unmount.</p></section>;
}
