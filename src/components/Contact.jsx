import { profile } from "../data.js";

export default function Contact() {
  return (
    <section id="contact" className="section container contact">
      <h2>Let's talk</h2>
      <p className="lead">
        I'm open to Frontend Developer and React Developer opportunities in Dubai and across the UAE. Feel free to reach out via email to discuss opportunities and collaborations.
      </p>
      <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="hero__cta">
        <a className="btn btn--primary" href={profile.cv} download>Download CV</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn profile</a>
      </div>
    </section>
  );
}
