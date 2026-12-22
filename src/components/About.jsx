import { aboutText, aboutText2, stats } from "../data.js";

export default function About() {
  return (
    <section id="about" className="section container">
      <h2>About me</h2>
      <div className="about">
        <div className="prose">
          <p>{aboutText}</p>
          <p>{aboutText2}</p>
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
