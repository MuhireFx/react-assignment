import { useState } from "react";
import Components from "./Components";
import Events from "./Events";
import Forms from "./Forms";
import Routing from "./Routing";
import Memo from "./Memo";
import Registration from "./Registration";

// App shows ONE section at a time. The "page" state remembers which one.
const pages = { Components, Events, Forms, Routing, Memo, Registration };

export default function App() {
  const [page, setPage] = useState("Components");
  const Page = pages[page]; // pick the component that matches the chosen name
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 16, fontFamily: "sans-serif" }}>
     <h1>React Assignment</h1>
<p>
  <b>MUHIRE JEAN DE DIEU</b> – Reg No: <b>225062152</b>
  <br />
  <b>MUCYO JULIUS</b> – Reg No: <b>22507426</b>
</p>
      <nav style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {Object.keys(pages).map((name) => (
          <button key={name} onClick={() => setPage(name)}
            style={{ fontWeight: name === page ? "bold" : "normal" }}>
            {name}
          </button>
        ))}
      </nav>
      <Page />
    </div>
  );
}
