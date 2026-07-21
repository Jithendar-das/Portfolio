import Eyebrow from "./Eyebrow";
import { EDUCATION, CERTS } from "../data";

export default function Education() {
  return (
    <section id="education">
      <Eyebrow n="05" text="Education" />
      <div className="edu-row">
        <div>
          <div className="edu-name">{EDUCATION.degree}</div>
          <div className="edu-sub">{EDUCATION.school}</div>
        </div>
        <div className="edu-year">{EDUCATION.year}</div>
      </div>

      <div style={{ marginTop: 60 }}>
        <Eyebrow n="06" text="Certifications" />
        {CERTS.map((c) => (
          <div className="cert-row" key={c.name}>
            <div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-issuer">{c.issuer}</div>
            </div>
            {c.date && <div className="cert-date">{c.date}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
