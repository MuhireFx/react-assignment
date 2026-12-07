import { useState } from "react";
import Q from "./Q";

// Q11 – login form (one state object holds both fields)
function LoginForm() {
  const [form, setForm] = useState({ username: "", password: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert(`Welcome, ${form.username}!`); };
  return (
    <form onSubmit={handleSubmit}>
      <input name="username" placeholder="Username" value={form.username} onChange={handleChange} /><br />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} /><br />
      <button type="submit">Login</button>
    </form>
  );
}

// Q12 – controlled input: the value lives in state, and we show it below
function EchoForm() {
  const [value, setValue] = useState("");
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <p>You typed: {value}</p>
    </form>
  );
}

// Q13 – validation: build an "errors" object on submit
function ValidatedForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [ok, setOk] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Enter a valid email";
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    setOk(Object.keys(newErrors).length === 0);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <div style={{ color: "red" }}>{errors.email}</div>
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <div style={{ color: "red" }}>{errors.password}</div>
      <button type="submit">Submit</button>
      {ok && <p style={{ color: "green" }}>Form is valid ✔</p>}
    </form>
  );
}

// Q14 – multi-step: "step" says which part to show, "data" keeps everything
function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", address: "", card: "" });
  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });
  return (
    <div>
      <p>Step {step} of 3</p>
      {step === 1 && <input name="name" placeholder="Full name" value={data.name} onChange={handleChange} />}
      {step === 2 && <input name="address" placeholder="Address" value={data.address} onChange={handleChange} />}
      {step === 3 && <input name="card" placeholder="Card number" value={data.card} onChange={handleChange} />}
      <div style={{ marginTop: 8 }}>
        {step > 1 && <button onClick={() => setStep(step - 1)}>Back</button>}
        {step < 3 && <button onClick={() => setStep(step + 1)}>Next</button>}
        {step === 3 && <button onClick={() => alert(JSON.stringify(data, null, 2))}>Finish</button>}
      </div>
    </div>
  );
}

// Q15 – checkboxes: keep an array of selected values
function CheckboxForm() {
  const options = ["React", "JavaScript", "CSS", "HTML"];
  const [selected, setSelected] = useState([]);
  const toggle = (opt) =>
    setSelected(selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt]);
  return (
    <div>
      {options.map((opt) => (
        <label key={opt} style={{ display: "block" }}>
          <input type="checkbox" checked={selected.includes(opt)} onChange={() => toggle(opt)} /> {opt}
        </label>
      ))}
      <p>Selected: {selected.length ? selected.join(", ") : "none"}</p>
    </div>
  );
}

export default function Forms() {
  return (
    <>
      <Q n={11} title="Login form"><LoginForm /></Q>
      <Q n={12} title="Controlled input"><EchoForm /></Q>
      <Q n={13} title="Email & password validation"><ValidatedForm /></Q>
      <Q n={14} title="Multi-step form"><MultiStepForm /></Q>
      <Q n={15} title="Checkboxes"><CheckboxForm /></Q>
    </>
  );
}
