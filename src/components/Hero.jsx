import { useEffect, useState } from "react";
import { profile } from "../data.js";

const lines = [
  "$ npm run build",
  "✓ React application compiled",
  "✓ TypeScript validation passed",
  "✓ Components optimized",
  "✓ API integrations verified",
  "✓ WebSocket connections implemented",
  "✓ Production bugs resolved",
];

function Terminal() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(lines.length);
      return;
    }
    if (count >= lines.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), 650);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal__bar">
        <span /><span /><span />
        <strong>deploy — main</strong>
      </div>
      <pre className="terminal__body">
        {lines.slice(0, count).map((l, i) => (
          <div key={i} className={l.startsWith("✓") ? "ok" : ""}>{l}</div>
        ))}
        <span className="cursor" />
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero__text">
        <p className="badge"><span className="dot" /> Open to new roles</p>
        <p className="hero__hi">Hi, I'm</p>
        <h1>{profile.name}</h1>
        <ul className="hero__roles">
          {profile.roles.map((r) => <li key={r}>{r}</li>)}
        </ul>
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__cta">
          <a className="btn btn--primary" href={profile.cv} download>Download CV</a>
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
        </div>
        <p className="muted">{profile.location}</p>
      </div>
      <div className="hero__visual">
        <Terminal />
        <img className="hero__photo" src={profile.photo} alt="Portrait of Karthihapriya S" width="220" height="220" />
      </div>
    </section>
  );
}
