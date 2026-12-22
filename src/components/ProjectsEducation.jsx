import { projects, education, certifications } from "../data.js";

export default function ProjectsEducation() {
  return (
    <section className="section container two-col">
      <div id="projects">
        <h2>Projects</h2>
        {projects.map((p) => (
          <article className="card" key={p.name}>
            <h3>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer noopener">{p.name}</a>
              ) : (
                p.name
              )}
            </h3>
            <p className="muted">{p.technology}</p>
            <ul className="bullets">
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <div id="education">
        <h2>Education</h2>
        <ul className="edu">
          {education.map((e) => (
            <li key={e.title}>
              <h3>{e.title}</h3>
              <p className="muted">{e.meta}</p>
            </li>
          ))}
        </ul>
        <h2 className="subhead">Certifications</h2>
        <ul className="edu">
          {certifications.map((c) => (
            <li key={c.title}>
              <h3>{c.title}</h3>
              <p className="muted">{c.meta}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
