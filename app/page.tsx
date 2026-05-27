import type { CSSProperties } from "react";

const appUrl = "https://kinjal84.github.io/sql-query-visualizer";

const features = [
  {
    title: "Step-by-step SQL flow",
    description:
      "Watch each SQL clause execute in sequence and understand exactly how rows are transformed.",
  },
  {
    title: "Interactive table simulation",
    description:
      "Edit source data and instantly see how filtering, joins, and aggregation affect output.",
  },
  {
    title: "Built for learning and demos",
    description:
      "Perfect for interview prep, teaching sessions, and debugging complex queries.",
  },
];

const faqs = [
  {
    q: "Who is this for?",
    a: "Students, developers, analysts, and instructors who want to understand SQL behavior visually.",
  },
  {
    q: "What SQL concepts can I explore?",
    a: "SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT, and aggregate functions.",
  },
  {
    q: "Do I need a database connection?",
    a: "No. The app simulates SQL logic using editable sample tables directly in the browser.",
  },
];

const sectionStyle: CSSProperties = {
  background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
  border: "1px solid var(--border)",
  borderRadius: 18,
  padding: 28,
};

export default function HomePage() {
  return (
    <main>
      <section className="container" style={{ padding: "72px 0 36px" }}>
        <p style={{ color: "var(--muted)", marginBottom: 10 }}>SQL Flow</p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)", margin: "0 0 16px" }}>
          Understand SQL execution visually
        </h1>
        <p style={{ maxWidth: 700, color: "var(--muted)", lineHeight: 1.6, marginBottom: 28 }}>
          SQL Query Visualizer helps you see how each clause transforms your data.
          Great for learning, teaching, and validating complex queries.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            href={appUrl}
            target="_blank"
            style={{
              background: "var(--primary)",
              color: "#fff",
              borderRadius: 12,
              padding: "12px 20px",
              fontWeight: 600,
            }}
          >
            Open App
          </a>
          <a
            href="#features"
            style={{
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "12px 20px",
              color: "var(--text)",
            }}
          >
            Explore Features
          </a>
        </div>
      </section>

      <section id="features" className="container" style={{ padding: "18px 0" }}>
        <h2 style={{ marginBottom: 16 }}>Why teams use SQL Flow</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 14,
          }}
        >
          {features.map((feature) => (
            <article key={feature.title} style={sectionStyle}>
              <h3 style={{ marginTop: 0 }}>{feature.title}</h3>
              <p style={{ marginBottom: 0, color: "var(--muted)", lineHeight: 1.6 }}>
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: "18px 0" }}>
        <div style={sectionStyle}>
          <h2 style={{ marginTop: 0 }}>Product preview</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
            Write your query, edit sample tables, and run the visualizer to inspect each execution
            step. This makes SQL logic intuitive for learners and fast to explain in demos.
          </p>
          <a href={appUrl} style={{ color: "#9ec0ff", fontWeight: 600 }}>
            Launch the SQL visualizer
          </a>
        </div>
      </section>

      <section className="container" style={{ padding: "18px 0 72px" }}>
        <h2 style={{ marginBottom: 16 }}>FAQ</h2>
        <div style={{ display: "grid", gap: 12 }}>
          {faqs.map((item) => (
            <article key={item.q} style={sectionStyle}>
              <h3 style={{ marginTop: 0 }}>{item.q}</h3>
              <p style={{ marginBottom: 0, color: "var(--muted)", lineHeight: 1.6 }}>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
