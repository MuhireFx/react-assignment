// Needs:  npm install react-router-dom
// MemoryRouter keeps the "URL" inside this demo so it doesn't clash with the rest of the app.
// In your own project use <BrowserRouter> instead (same code, real browser URLs).
import { MemoryRouter, Routes, Route, Link, NavLink, useParams, Outlet } from "react-router-dom";
import Q from "./Q";

const Home = () => <h3>Home page</h3>;
const About = () => <h3>About page</h3>;
const Contact = () => <h3>Contact page</h3>;

// Q17 – useParams reads :id from the URL
function ProductDetails() {
  const { id } = useParams();
  return <h3>Product details – ID: {id}</h3>;
}

// Q19 – the "*" route matches anything not defined
const NotFound = () => <h3>404 – Page not found</h3>;

// Q20 – nested routes: Blog is the parent, <Outlet /> is where the child appears
function Blog() {
  return (
    <div>
      <h3>Blog</h3>
      <Link to="/blog/1">Post 1</Link> | <Link to="/blog/2">Post 2</Link>
      <Outlet />
    </div>
  );
}
const BlogIndex = () => <p>Choose a post above.</p>;
function Post() {
  const { postId } = useParams();
  return <p>Reading post number {postId}</p>;
}

// Q18 – navigation bar (NavLink highlights the active link)
function NavBar() {
  const style = ({ isActive }) => ({ marginRight: 12, fontWeight: isActive ? "bold" : "normal" });
  return (
    <nav style={{ marginBottom: 12 }}>
      <NavLink to="/" style={style}>Home</NavLink>
      <NavLink to="/about" style={style}>About</NavLink>
      <NavLink to="/contact" style={style}>Contact</NavLink>
      <NavLink to="/products/42" style={style}>Product 42</NavLink>
      <NavLink to="/blog" style={style}>Blog</NavLink>
      <NavLink to="/oops" style={style}>Broken link</NavLink>
    </nav>
  );
}

export default function Routing() {
  return (
    <Q n="16–20" title="Router: pages, URL param, navbar, 404, nested routes">
      <MemoryRouter>
        <NavBar />
        <Routes>
          {/* Q16 – three basic pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* Q17 */}
          <Route path="/products/:id" element={<ProductDetails />} />
          {/* Q20 */}
          <Route path="/blog" element={<Blog />}>
            <Route index element={<BlogIndex />} />
            <Route path=":postId" element={<Post />} />
          </Route>
          {/* Q19 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MemoryRouter>
    </Q>
  );
}
