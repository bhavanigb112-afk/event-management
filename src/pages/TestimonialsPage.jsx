import { useState } from "react";
import useReveal from "../hooks/useReveal";
import { TESTIMONIALS_DATA, CATEGORIES } from "../data/siteData";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "wedding", label: "Weddings" },
  { id: "corporate", label: "Corporate" },
  { id: "concert", label: "Concerts" },
  { id: "gala", label: "Galas" },
];

export default function TestimonialsPage() {
  useReveal();
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? TESTIMONIALS_DATA
      : TESTIMONIALS_DATA.filter((t) => t.tag === activeFilter);

  return (
    <div className="page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-eyebrow">Client Stories</div>
        <h1 className="page-hero-title">Testimonials</h1>
        <p className="page-hero-sub">
          Words from the people whose events we had the privilege of creating.
        </p>
      </div>

      <section style={{ background: "var(--black)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/* Filters */}
          <div className="portfolio-filters reveal" style={{ marginBottom: "3.5rem" }}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className={`filter-btn ${activeFilter === f.id ? "active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Summary stat */}
          <div
            className="reveal reveal-delay-1"
            style={{
              display: "flex",
              gap: "3rem",
              marginBottom: "4rem",
              padding: "2rem",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              flexWrap: "wrap",
            }}
          >
            {[
              { num: "98%", label: "Satisfaction Rate" },
              { num: "340+", label: "Events Reviewed" },
              { num: "4.9/5", label: "Average Rating" },
              { num: "100%", label: "Would Recommend" },
            ].map((s) => (
              <div key={s.label} style={{ borderLeft: "2px solid var(--electric)", paddingLeft: "1.2rem" }}>
                <div style={{ fontFamily: "var(--ff-display)", fontSize: "2rem", color: "var(--white)", lineHeight: 1 }}>
                  {s.num}
                </div>
                <div style={{ fontFamily: "var(--ff-body)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginTop: "0.3rem" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials grid */}
          <div className="testimonials-grid">
            {filtered.map((t, i) => (
              <div
                key={t.id}
                className={`testimonial-card reveal reveal-delay-${(i % 3) + 1}`}
              >
                <span className={`testimonial-tag tag-${t.tag}`}>
                  {t.tagLabel}
                </span>
                <div className="testimonial-stars">{"★".repeat(t.stars)}</div>
                <div className="testimonial-quote-icon">"</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-footer">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="testimonial-avatar"
                  />
                  <div>
                    <div className="testimonial-author-name">{t.name}</div>
                    <div className="testimonial-author-meta">
                      {t.role}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--ff-body)",
                        fontSize: "0.7rem",
                        color: "var(--smoke)",
                        marginTop: "0.1rem",
                      }}
                    >
                      {t.event}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "5rem 0",
                color: "var(--muted)",
                fontFamily: "var(--ff-serif)",
                fontStyle: "italic",
                fontSize: "1.2rem",
              }}
            >
              No reviews in this category yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
