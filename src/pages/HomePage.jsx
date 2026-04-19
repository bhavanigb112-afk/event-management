import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useReveal from "../hooks/useReveal";
import PortfolioCard from "../components/PortfolioCard";
import {
  SERVICES_DATA,
  PORTFOLIO_ITEMS,
  TESTIMONIALS_DATA,
  CATEGORIES,
  MARQUEE_ITEMS,
} from "../data/siteData";

// Show only first 3 services on home
const HOME_SERVICES = SERVICES_DATA.slice(0, 3);
// Featured portfolio items
const HOME_PORTFOLIO = PORTFOLIO_ITEMS.slice(0, 4);

export default function HomePage() {
  useReveal();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        {/* ── Background Video ── */}
        <div className="hero-video-wrap">
          <div className="hero-video-fallback" />
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80"
          >
            <source
              src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2155dc09a86a9b2b90b95ef84cf7d795023&profile_id=164&oauth2_token_id=57447761"
              type="video/mp4"
            />
          </video>
        </div>

        <div className="hero-overlay" />
        <div className="hero-grid-lines" />

        <div className="hero-content">
          <div className="hero-label">India's Premier Event Agency</div>
          <h1 className="hero-title">
            We Make
            <span className="hero-title-accent">Moments</span>
            Legendary
          </h1>
          <p className="hero-subtitle">
            From palatial weddings to world-class concerts — we architect
            experiences that outlive the evening.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate("/portfolio")}>
              View Our Work ↗
            </button>
            <button className="btn-ghost" onClick={() => navigate("/contact")}>
              Plan Your Event
            </button>
          </div>
        </div>

        <div className="hero-stats">
          {[
            { num: "340+", label: "Events Delivered" },
            { num: "98%", label: "Client Satisfaction" },
            { num: "14yrs", label: "In the Industry" },
            { num: "12", label: "Awards Won" },
          ].map((s) => (
            <div className="hero-stat-item" key={s.label}>
              <div className="hero-stat-num">{s.num}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORY STRIP ── */}
      <div className="category-strip">
        <div className="category-track">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className={`category-item ${activeCategory === cat.id ? "active" : ""}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="category-icon">{cat.icon}</span>
              {cat.label}
            </div>
          ))}
        </div>
      </div>

      {/* ── MARQUEE ── */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...Array(3)].flatMap((_, i) =>
            MARQUEE_ITEMS.map((item, j) => (
              <span key={`${i}-${j}`} className="marquee-item">
                {item}
                <span className="marquee-sep" />
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── SERVICES PREVIEW ── */}
      <section style={{ background: "var(--deep)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-header reveal">
            <div className="section-label">What We Do</div>
            <h2 className="section-title">
              Every Event,
              <br />
              <em>Masterfully</em> Executed
            </h2>
            <p className="section-sub" style={{ marginTop: "1rem" }}>
              From the first brief to the final bow, we bring obsessive craft
              to every layer of your event.
            </p>
          </div>

          <div className="services-grid">
            {HOME_SERVICES.map((svc, i) => (
              <div
                key={svc.id}
                className={`service-card reveal reveal-delay-${i + 1}`}
              >
                <div className="service-num">0{svc.id}</div>
                <div className="service-icon-wrap">{svc.icon}</div>
                <div className="service-title">{svc.title}</div>
                <div className="service-desc">{svc.desc}</div>
                <button
                  className="service-link"
                  onClick={() => navigate("/services")}
                >
                  Learn More →
                </button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "3rem", textAlign: "center" }} className="reveal">
            <button className="btn-ghost" onClick={() => navigate("/services")}>
              View All Services →
            </button>
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW ── */}
      <section style={{ background: "var(--black)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div
            className="section-header reveal"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem" }}
          >
            <div>
              <div className="section-label">Recent Work</div>
              <h2 className="section-title">
                Events That
                <br />
                <em>Define</em> Moments
              </h2>
            </div>
            <button className="btn-ghost" onClick={() => navigate("/portfolio")}>
              Full Portfolio →
            </button>
          </div>

          <div className="portfolio-grid reveal">
            {HOME_PORTFOLIO.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL PREVIEW ── */}
      <section style={{ background: "var(--surface)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-header reveal" style={{ textAlign: "center" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>
              Client Stories
            </div>
            <h2 className="section-title">
              Voices of <em>Delight</em>
            </h2>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS_DATA.slice(0, 3).map((t, i) => (
              <div
                key={t.id}
                className={`testimonial-card reveal reveal-delay-${i + 1}`}
              >
                <span
                  className={`testimonial-tag tag-${t.tag}`}
                >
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
                    <div className="testimonial-author-meta">{t.event}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "3rem", textAlign: "center" }} className="reveal">
            <button className="btn-ghost" onClick={() => navigate("/testimonials")}>
              Read All Reviews →
            </button>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="reveal">
          <div className="section-label" style={{ justifyContent: "center" }}>
            Let's Begin
          </div>
          <h2 className="section-title">
            Your Vision,
            <br />
            <em>Perfectly</em> Realised
          </h2>
          <p className="section-sub" style={{ marginTop: "1rem" }}>
            Tell us about your event and we'll craft a proposal within 48 hours.
          </p>
        </div>
        <div className="cta-actions reveal reveal-delay-1" style={{ marginTop: "2.5rem" }}>
          <button className="btn-primary" onClick={() => navigate("/contact")}>
            Start Planning →
          </button>
          <button className="btn-ghost" onClick={() => navigate("/portfolio")}>
            See Our Work
          </button>
        </div>
      </section>
    </>
  );
}
