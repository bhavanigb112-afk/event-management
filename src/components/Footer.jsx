import { Link } from "react-router-dom";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Team", path: "/team" },
  { name: "Contact", path: "/contact" },
];

const SERVICES_LINKS = [
  "Event Planning",
  "Décor & Design",
  "AV & Production",
  "Catering Coordination",
  "Photography & Film",
  "Guest Experience",
];

const SOCIALS = ["📘", "📷", "🐦", "▶", "💼"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="footer-brand">
            Event<span>Flow</span>
          </div>
          <p className="footer-desc">
            India's premier event design agency. Crafting extraordinary
            experiences for weddings, corporate summits, concerts, and galas
            since 2010.
          </p>
          <div className="footer-social" style={{ marginTop: "1.5rem" }}>
            {SOCIALS.map((ico, i) => (
              <button key={i} className="footer-social-btn" aria-label={`Social ${i}`}>
                {ico}
              </button>
            ))}
          </div>
        </div>

        {/* Navigate */}
        <div>
          <div className="footer-heading">Navigate</div>
          <ul className="footer-links">
            {NAV_LINKS.map((l) => (
              <li key={l.name}>
                <Link to={l.path}>{l.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <div className="footer-heading">Services</div>
          <ul className="footer-links">
            {SERVICES_LINKS.map((s) => (
              <li key={s}>
                <a href="#">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-heading">Get in Touch</div>
          <p
            style={{
              fontFamily: "var(--ff-body)",
              color: "var(--muted)",
              fontSize: "0.88rem",
              lineHeight: 1.8,
            }}
          >
            12, Studio Lane
            <br />
            Bandra West, Mumbai 400050
            <br />
            <br />
            +91 98200 12345
            <br />
            hello@eventflow.in
            <br />
            <br />
            Mon–Sat: 9:00 AM – 7:00 PM
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2024 EventFlow. All rights reserved.</span>
        <span>Crafted with precision in Mumbai, India 🇮🇳</span>
      </div>
    </footer>
  );
}
