import Eyebrow from "./Eyebrow";
import { EXPERIENCE } from "../data";

export default function Experience() {
  return (
    <section id="experience">
      <Eyebrow n="03" text="Experience" />
      <div className="exp-block">
        <h3 className="exp-title">{EXPERIENCE.title}</h3>
        <div className="exp-meta">{EXPERIENCE.company}</div>
        <ul className="exp-list">
          {EXPERIENCE.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
