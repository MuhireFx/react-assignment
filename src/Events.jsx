import { useState } from "react";
import Q from "./Q";

// Q6 – a boolean state flips each click
function Toggle() {
  const [on, setOn] = useState(false);
  return <button onClick={() => setOn(!on)}>{on ? "ON" : "OFF"}</button>;
}

// Q7 – counter
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count - 1)}>-</button>
      <span style={{ margin: "0 12px" }}>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

// Q8 – onMouseEnter / onMouseLeave change the color state
function HoverBox() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ padding: 20, background: hovered ? "gold" : "lightgray" }}>
      Hover over me
    </div>
  );
}

// Q9 – form that logs input (open the browser console with F12)
function LogForm() {
  const [text, setText] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading
    console.log("User typed:", text);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type something" />
      <button type="submit">Submit</button>
    </form>
  );
}

// Q10 – dropdown that opens/closes
function Dropdown() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("");
  return (
    <div>
      <button onClick={() => setOpen(!open)}>{choice || "Choose a fruit"} ▾</button>
      {open && (
        <ul style={{ border: "1px solid #aaa", listStyle: "none", padding: 4, width: 150 }}>
          {["Apple", "Banana", "Orange"].map((o) => (
            <li key={o} style={{ cursor: "pointer", padding: 4 }}
              onClick={() => { setChoice(o); setOpen(false); }}>
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Events() {
  return (
    <>
      <Q n={6} title="ON / OFF toggle"><Toggle /></Q>
      <Q n={7} title="Counter"><Counter /></Q>
      <Q n={8} title="Hover changes color"><HoverBox /></Q>
      <Q n={9} title="Form logs to console"><LogForm /></Q>
      <Q n={10} title="Dropdown menu"><Dropdown /></Q>
    </>
  );
}
