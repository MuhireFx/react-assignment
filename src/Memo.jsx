import { memo, useRef, useState, useEffect } from "react";
import Q from "./Q";

// React.memo = "only re-render me if my props actually changed".
// RenderCount helps you SEE re-renders: useRef survives renders without causing new ones.
function useRenderCount() {
  const count = useRef(0);
  count.current += 1;
  return count.current;
}

// Q21 – child gets a prop; typing in the parent does not re-render it
const Child = memo(function Child({ name }) {
  return <p>Child (name = {name}) rendered {useRenderCount()} time(s)</p>;
});
function Q21() {
  const [text, setText] = useState("");
  return (
    <>
      <input placeholder="Type here (parent re-renders)" value={text} onChange={(e) => setText(e.target.value)} />
      <Child name="Alice" />
    </>
  );
}

// Q22 – counter + memoized list of unrelated items
const Items = memo(function Items({ items }) {
  return (
    <div>
      <small>Items rendered {useRenderCount()} time(s)</small>
      <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
});
const staticItems = ["Pen", "Book", "Bag"]; // defined OUTSIDE so the array is the same every render
function Q22() {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <Items items={staticItems} />
    </>
  );
}

// Q23 – slow calculation only runs again when "n" changes
const Heavy = memo(function Heavy({ n }) {
  let sum = 0;
  for (let i = 0; i < n * 1_000_000; i++) sum += i; // pretend this is expensive
  return <p>Heavy result for {n}: {sum} (computed {useRenderCount()} time(s))</p>;
});
function Q23() {
  const [n, setN] = useState(10);
  const [note, setNote] = useState("");
  return (
    <>
      <button onClick={() => setN(n + 10)}>Increase n</button>{" "}
      <input placeholder="Unrelated typing is fast" value={note} onChange={(e) => setNote(e.target.value)} />
      <Heavy n={n} />
    </>
  );
}

// Q24 – todo app: typing in the input does NOT re-render the list
const TodoList = memo(function TodoList({ todos }) {
  return (
    <div>
      <small>List rendered {useRenderCount()} time(s)</small>
      <ul>{todos.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </div>
  );
});
function Q24() {
  const [todos, setTodos] = useState(["Learn React"]);
  const [input, setInput] = useState("");
  const add = () => {
    if (!input.trim()) return;
    setTodos([...todos, input]);
    setInput("");
  };
  return (
    <>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="New todo" />
      <button onClick={add}>Add</button>
      <TodoList todos={todos} />
    </>
  );
}

// Q25 – the clock updates every second, the static header never re-renders
const StaticHeader = memo(function StaticHeader() {
  return <h4>Live clock (header rendered {useRenderCount()} time(s))</h4>;
});
function Q25() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // cleanup when the component disappears
  }, []);
  return (
    <>
      <StaticHeader />
      <p>{time.toLocaleTimeString()}</p>
    </>
  );
}

export default function Memo() {
  return (
    <>
      <Q n={21} title="memo child"><Q21 /></Q>
      <Q n={22} title="Counter + memoized list"><Q22 /></Q>
      <Q n={23} title="Heavy calculation"><Q23 /></Q>
      <Q n={24} title="Todo list with memo"><Q24 /></Q>
      <Q n={25} title="Live time, static parts"><Q25 /></Q>
    </>
  );
}
