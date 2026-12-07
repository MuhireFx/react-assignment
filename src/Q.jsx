// A small wrapper that draws a box with the question number, so every exercise is easy to find.
export default function Q({ n, title, children }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12, margin: "12px 0" }}>
      <strong>Q{n}. {title}</strong>
      <div style={{ marginTop: 8 }}>{children}</div>
    </div>
  );
}
