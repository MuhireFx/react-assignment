import Q from "./Q";

// Q1 – two simple components
function Welcome() {
  return <h3>Welcome to my React app!</h3>;
}
function CurrentDate() {
  return <p>Today is {new Date().toDateString()}</p>;
}

// Q2 – child shows ONE hobby, parent loops over the list
function Hobby({ name }) {
  return <li>{name}</li>;
}
function HobbyList() {
  const hobbies = ["Reading", "Football", "Coding", "Music"];
  return (
    <ul>
      {hobbies.map((h) => <Hobby key={h} name={h} />)}
    </ul>
  );
}

// Q3 – reusable button: text and color come in as props
function MyButton({ text, color }) {
  return (
    <button style={{ background: color, color: "white", border: "none", padding: "8px 16px", borderRadius: 6, marginRight: 8 }}>
      {text}
    </button>
  );
}

// Q4 – profile card with name, age, email props
function ProfileCard({ name, age, email }) {
  return (
    <div style={{ background: "#f3f3f3", padding: 10, borderRadius: 8, width: 220 }}>
      <h4 style={{ margin: 0 }}>{name}</h4>
      <p style={{ margin: "4px 0" }}>Age: {age}</p>
      <p style={{ margin: 0 }}>{email}</p>
    </div>
  );
}

// Q5 – .map() turns an array into a list of <li>
function ItemList() {
  const items = ["Apple", "Banana", "Mango"];
  return <ul>{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}

export default function Components() {
  return (
    <>
      <Q n={1} title="Welcome message + current date"><Welcome /><CurrentDate /></Q>
      <Q n={2} title="Parent / child hobbies"><HobbyList /></Q>
      <Q n={3} title="Reusable button">
        <MyButton text="Save" color="green" />
        <MyButton text="Delete" color="crimson" />
      </Q>
      <Q n={4} title="Profile card"><ProfileCard name="Aline Uwase" age={21} email="aline@example.com" /></Q>
      <Q n={5} title="List with .map()"><ItemList /></Q>
    </>
  );
}
