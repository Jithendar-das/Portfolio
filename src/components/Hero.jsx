import { ArrowUpRight } from "lucide-react";
import { scrollTo } from "../utils/scrollTo";

export default function Hero() {
  return (
    <section className="hero fade-in">
      <div className="hero-kicker">Full Stack Developer</div>
      <h1>Jithendar Das Nethala</h1>
      <p className="hero-role">
        React JS <em>·</em> Spring Boot <em>·</em> Java — building end to end
        web applications from Andhra Pradesh, India
      </p>
      <div className="hairline" />
      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => scrollTo("projects")}>
          View Work <ArrowUpRight size={14} />
        </button>
        <button className="btn" onClick={() => scrollTo("contact")}>
          Get In Touch
        </button>
      </div>
    </section>
  );
}
