import React from "react";

export default function LogsChoices() {
  return (
    <div className="page">
      <header className="hero">
        <h1>Log’s Choices</h1>
        <p>Best Finds of Amazon.</p>
      </header>

      <section className="intro">
        These are my personally curated tools to help you be smarter,
        work faster, and stay ahead.
      </section>

      <Section title="Productivity Essentials">
        <Item name="Noise Cancelling Headphones" desc="Deep focus anywhere." />
        <Item name="Smart Desk Lamp + Wireless Charging" desc="One clean setup." />
        <Item name="Digital Planner Tablet (e-Ink)" desc="Organize everything." />
      </Section>

      <Section title="Study Tech Upgrades">
        <Item name="Mechanical Keyboard for Typing & Coding" desc="Speed & precision." />
        <Item name="Laptop Stand + External Mouse Combo" desc="Comfort meets performance." />
      </Section>

      <Section title="Daily Carry & Lifestyle">
        <Item name="Anti-Theft Backpack with USB Charging" desc="Built for motion." />
        <Item name="Insulated Smart Water Bottle" desc="Hydration optimized." />
      </Section>

      <footer>
        <p>Performance is a lifestyle.</p>
        <small>
       
        </small>
      </footer>

      <style>{css}</style>
    </div>
  );
}

const Section = ({ title, children }) => (
  <div className="section">
    <h2>{title}</h2>
    <div className="grid">{children}</div>
  </div>
);

const Item = ({ name, desc }) => (
  <div className="card">
    <h3>{name}</h3>
    <p>{desc}</p>
    <a href="#">View on Amazon →</a>
  </div>
);

const css = `
.page {
  font-family: 'Inter', system-ui;
  background: linear-gradient(120deg,#0f172a,#020617);
  color: white;
  min-height: 100vh;
  padding: 3rem 1.5rem;
}

.hero {
  text-align: center;
  margin-bottom: 3rem;
}

.hero h1 {
  font-size: 3.5rem;
  background: linear-gradient(to right,#38bdf8,#a78bfa);
  -webkit-background-clip: text;
  color: transparent;
}

.hero p {
  font-size: 1.1rem;
  color: #cbd5f5;
}

.intro {
  max-width: 720px;
  margin: auto;
  text-align: center;
  color: #e5e7eb;
  margin-bottom: 3rem;
}

.section {
  max-width: 1100px;
  margin: 2.5rem auto;
}

.section h2 {
  margin-bottom: 1rem;
  color: #93c5fd;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
  gap: 1.5rem;
}

.card {
  background: rgba(255,255,255,0.05);
  border-radius: 16px;
  padding: 1.5rem;
  backdrop-filter: blur(8px);
  transition: transform .3s;
}

.card:hover {
  transform: translateY(-6px);
}

.card h3 {
  margin-bottom: .5rem;
}

.card p {
  color: #d1d5db;
}

.card a {
  display: inline-block;
  margin-top: 1rem;
  color: #38bdf8;
  text-decoration: none;
  font-weight: 600;
}

footer {
  text-align: center;
  margin-top: 4rem;
  color: #c7d2fe;
}
`;
