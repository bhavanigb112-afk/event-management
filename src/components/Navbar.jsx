import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Team", path: "/team" },
];

export default function Navbar({ onContactClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const mobileMenuStyle = menuOpen
    ? {
        display: "flex",
        flexDirection: "column",
        position: "absolute",
        top: "var(--nav-h)",
        left: 0,
        right: 0,
        background: "rgba(8,8,16,0.98)",
        backdropFilter: "blur(20px)",
        padding: "1.5rem 3rem",
        borderBottom: "1px solid var(--border-lit)",
        gap: "1.2rem",
        zIndex: 999,
      }
    : {};

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      {/* Logo */}
      <div className="nav-logo" onClick={() => { navigate("/"); setMenuOpen(false); }}>
        Event<span className="nav-logo-dot">Flow</span>
      </div>

      {/* Desktop links */}
      <ul className="nav-links" style={mobileMenuStyle}>
        {NAV_LINKS.map((l) => (
          <li key={l.name}>
            <NavLink
              to={l.path}
              end={l.path === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              {l.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button
          className="nav-cta"
          onClick={() => { navigate("/contact"); setMenuOpen(false); }}
        >
          Get a Quote
        </button>
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </div>
      </div>
    </nav>
  );
}
