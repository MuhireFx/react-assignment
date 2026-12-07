import { useState } from "react";
import Q from "./Q";

// ONE reusable form. Each form below is just a list of fields:
//   name   = key in the state, label = text shown, type = input type,
//   check  = function that returns true when the value is valid, error = message if not,
//   options = if present, the field becomes a dropdown.
function RegistrationForm({ fields }) {
  const empty = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(null);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    fields.forEach((f) => {
      const v = values[f.name].trim();
      if (!v) newErrors[f.name] = `${f.label} is required`;
      else if (f.check && !f.check(v)) newErrors[f.name] = f.error;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSaved(values);      // show what was registered
      setValues(empty);      // clear the form
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {fields.map((f) => (
        <div key={f.name} style={{ marginBottom: 8 }}>
          <label>{f.label}: </label>
          {f.options ? (
            <select name={f.name} value={values[f.name]} onChange={handleChange}>
              <option value="">-- choose --</option>
              {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type || "text"} value={values[f.name]} onChange={handleChange} />
          )}
          <div style={{ color: "red", fontSize: 13 }}>{errors[f.name]}</div>
        </div>
      ))}
      <button type="submit">Register</button>
      {saved && <pre style={{ background: "#eef", padding: 8 }}>Saved: {JSON.stringify(saved, null, 2)}</pre>}
    </form>
  );
}

// Reusable validation helpers
const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);
const isNumber = (v) => /^\d+$/.test(v);
const isAlphaNum = (v) => /^[a-zA-Z0-9]+$/.test(v);
const isYear = (v) => /^\d{4}$/.test(v);

const lecturer = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email", check: isEmail, error: "Invalid email format" },
  { name: "subject", label: "Subject" },
  { name: "phone", label: "Phone Number", check: isNumber, error: "Phone must be numeric" },
];
const student = [
  { name: "firstName", label: "First Name" },
  { name: "lastName", label: "Last Name" },
  { name: "email", label: "Email", check: isEmail, error: "Invalid email format" },
  { name: "studentId", label: "Student ID", check: isAlphaNum, error: "Only letters and numbers allowed" },
  { name: "dob", label: "Date of Birth", type: "date" },
];
const driver = [
  { name: "name", label: "Name" },
  { name: "license", label: "License Number" },
  { name: "phone", label: "Phone Number", check: isNumber, error: "Phone must be numeric" },
  { name: "vehicle", label: "Vehicle Type", options: ["Car", "Truck", "Motorcycle"] },
];
const book = [
  { name: "title", label: "Book Title" },
  { name: "author", label: "Author" },
  { name: "isbn", label: "ISBN" },
  { name: "year", label: "Published Year", check: isYear, error: "Year must be 4 digits" },
];
const moduleFields = [
  { name: "moduleName", label: "Module Name" },
  { name: "code", label: "Module Code" },
  { name: "description", label: "Description" },
  { name: "credits", label: "Credits", check: isNumber, error: "Credits must be numeric" },
];

export default function Registration() {
  return (
    <>
      <Q n={26} title="Lecturer registration"><RegistrationForm fields={lecturer} /></Q>
      <Q n={27} title="Student registration"><RegistrationForm fields={student} /></Q>
      <Q n={28} title="Driver registration"><RegistrationForm fields={driver} /></Q>
      <Q n={29} title="Book registration"><RegistrationForm fields={book} /></Q>
      <Q n={30} title="Module registration"><RegistrationForm fields={moduleFields} /></Q>
    </>
  );
}
