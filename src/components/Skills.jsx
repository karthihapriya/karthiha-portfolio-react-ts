import { skills } from "../data.js";

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <h2>Skills</h2>
      <p className="lead">The tools I use day to day, grouped by where they fit in a system.</p>
      <div className="skills">
        {Object.entries(skills).map(([group, items]) => (
          <div className="skills__group" key={group}>
            <h3>{group}</h3>
            <ul className="chips">
              {items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
