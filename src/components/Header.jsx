import { Menu, X } from "lucide-react";
import { NAV } from "../data";
import { scrollTo } from "../utils/scrollTo";

export default function Header({ active, menuOpen, setMenuOpen }) {
  return (
    <header>
      <div className="brand">
        Jithendar <span>Das</span>
      </div>
      <nav className="desktop-nav">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={`nav-link ${active === n.id ? "active" : ""}`}
            onClick={() => scrollTo(n.id)}
          >
            {n.label}
          </button>
        ))}
      </nav>
      <button
        className="menu-btn"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
