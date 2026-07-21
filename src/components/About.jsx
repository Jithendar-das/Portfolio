import Eyebrow from "./Eyebrow";

export default function About() {
  return (
    <section id="about">
      <Eyebrow n="01" text="About" />
      <p className="lede">
        A 2026 CS graduate who builds <em>complete</em> web applications — not
        just interfaces, but the APIs and data layers behind them.
      </p>
      <p className="body-text">
        I'm currently a <strong>Web Development Intern at SkillCraft
        Technology</strong>, working hands-on with React JS in a structured,
        real-world track. My focus is full stack development:{" "}
        <strong>React JS</strong> on the frontend, <strong>Spring Boot</strong>{" "}
        and Java on the backend, and REST APIs connecting the two. I'm an
        immediate joiner, open to relocation, currently looking for an
        entry-level software engineering role.
      </p>
    </section>
  );
}
