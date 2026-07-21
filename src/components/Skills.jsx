import Eyebrow from "./Eyebrow";
import { SKILL_GROUPS } from "../data";

export default function Skills() {
  return (
    <section id="skills">
      <Eyebrow n="02" text="Skills" />
      <div className="skills-grid">
        {SKILL_GROUPS.map((g) => (
          <div className="skill-col" key={g.label}>
            <div className="skill-col-label">{g.label}</div>
            {g.items.map((item) => (
              <div className="skill-item" key={item}>
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
