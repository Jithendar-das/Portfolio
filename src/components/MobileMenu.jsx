import { NAV } from "../data";
import { scrollTo } from "../utils/scrollTo";

export default function MobileMenu({ onNavigate }) {
  return (
    <div className="mobile-menu">
      {NAV.map((n) => (
        <button
          key={n.id}
          onClick={() => {
            scrollTo(n.id);
            onNavigate();
          }}
        >
          {n.label}
        </button>
      ))}
    </div>
  );
}
