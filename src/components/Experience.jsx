import { experience } from "../data.js";

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <h2>Experience</h2>
      <p className="lead">Two roles at Genpact, most recent first.</p>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.period + job.company}>
            <time>{job.period}</time>
            <h3>{job.title}</h3>
            <p className="company">{job.company} · {job.project}</p>
            <ul className="bullets">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
