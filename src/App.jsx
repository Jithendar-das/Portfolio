import { useState } from "react";
import Header from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { NAV } from "./data";
import { useActiveSection } from "./hooks/useActiveSection";

export default function App() {
  const active = useActiveSection(NAV.map((n) => n.id));
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bp-root">
      <Header active={active} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {menuOpen && <MobileMenu onNavigate={() => setMenuOpen(false)} />}

      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
