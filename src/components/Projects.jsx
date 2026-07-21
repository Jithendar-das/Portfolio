import Eyebrow from "./Eyebrow";
import { PROJECTS } from "../data";

export default function Projects() {
  return (
    <section id="projects">
      <Eyebrow n="04" text="Selected Work" />
      {PROJECTS.map((p) => (
        <div className="project-block" key={p.name}>
          <div className="project-head">
            <h3 className="project-name">{p.name}</h3>
            <span className="project-year">{p.year}</span>
          </div>
          <div className="project-tagline">{p.tagline}</div>
          <div className="project-stack">{p.stack}</div>
          <ul className="project-points">
            {p.points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
