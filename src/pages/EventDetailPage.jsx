import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import useReveal from "../hooks/useReveal";
import { PORTFOLIO_ITEMS } from "../data/siteData";

export default function EventDetailPage() {
  useReveal();
  const { id } = useParams();
  const navigate = useNavigate();
  const event = PORTFOLIO_ITEMS.find((e) => e.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!event) {
    return (
      <div
        className="page"
        style={{ textAlign: "center", padding: "10rem 3rem" }}
      >
        <div
          style={{
            fontFamily: "var(--ff-display)",
            fontSize: "3rem",
            color: "var(--muted)",
          }}
        >
          Event not found
        </div>
        <button
          className="btn-primary"
          style={{ marginTop: "2rem" }}
          onClick={() => navigate("/portfolio")}
        >
          Back to Portfolio
        </button>
      </div>
    );
  }

  const tagClass =
    event.tag === "wedding"
      ? "tag-wedding"
      : event.tag === "corporate"
      ? "tag-corporate"
      : event.tag === "concert"
      ? "tag-concert"
      : "tag-gala";

  // Related events (same category, not current)
  const related = PORTFOLIO_ITEMS.filter(
    (e) => e.tag === event.tag && e.id !== event.id
  ).slice(0, 3);

  return (
    <div style={{ paddingTop: "var(--nav-h)" }}>
      {/* ── HERO ── */}
      <div className="event-detail-hero">
        <img
          src={event.img}
          alt={event.title}
          className="event-detail-hero-img"
        />
        <div className="event-detail-hero-overlay" />
        <div className="event-detail-hero-content">
          <button
            onClick={() => navigate("/portfolio")}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid var(--border-lit)",
              color: "var(--white)",
              padding: "0.4rem 1rem",
              borderRadius: "3px",
              fontFamily: "var(--ff-body)",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              marginBottom: "1.2rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            ← Portfolio
          </button>
          <div className={`event-detail-tag ${tagClass}`}>{event.category}</div>
          <h1 className="event-detail-title">{event.title}</h1>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="event-detail-body">
        {/* Left: photos + description */}
        <div>
          {/* Photo grid */}
          <div className="event-photo-grid reveal">
            {event.photos.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${event.title} ${i + 1}`}
                loading="lazy"
              />
            ))}
            {/* Fill with placeholder if fewer than 3 photos */}
            {event.photos.length < 3 &&
              [...Array(3 - event.photos.length)].map((_, i) => (
                <img
                  key={`ph-${i}`}
                  src={`https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80`}
                  alt="Event detail"
                  loading="lazy"
                />
              ))}
          </div>

          {/* Description */}
          <div
            className="reveal reveal-delay-1"
            style={{ marginTop: "3rem" }}
          >
            <div className="section-label">About This Event</div>
            <h2
              style={{
                fontFamily: "var(--ff-serif)",
                fontSize: "1.8rem",
                color: "var(--white)",
                marginBottom: "1rem",
                lineHeight: 1.3,
              }}
            >
              {event.title}
            </h2>
            <p className="event-desc">{event.desc}</p>
            <p className="event-desc">
              Our team worked closely with the client from the earliest planning
              stages to ensure every element — from the first guest arrival to
              the final farewell — was executed with precision and warmth. No
              detail was too small, no ambition too large.
            </p>
          </div>
        </div>

        {/* Right: meta + quote */}
        <div className="event-sidebar reveal reveal-delay-2">
          {/* Event meta */}
          {[
            { label: "Event Type", val: event.category },
            { label: "Location", val: event.location },
            { label: "Year", val: event.year },
            { label: "Guests", val: `${event.guests} attendees` },
            {
              label: "Services",
              val: "Planning · Décor · AV · Catering · Photography",
            },
          ].map((m) => (
            <div key={m.label} className="event-meta-item">
              <div className="event-meta-label">{m.label}</div>
              <div className="event-meta-val">{m.val}</div>
            </div>
          ))}

          {/* Client quote */}
          <div className="event-client-quote" style={{ marginTop: "2rem" }}>
            <div
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "2rem",
                color: "var(--electric)",
                opacity: 0.5,
                lineHeight: 1,
                marginBottom: "0.8rem",
              }}
            >
              "
            </div>
            <p className="event-quote-text">{event.clientQuote}</p>
            <div className="event-quote-author">— {event.clientName}</div>
          </div>

          {/* CTA */}
          <div style={{ marginTop: "2.5rem" }}>
            <button
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={() => navigate("/contact")}
            >
              Plan a Similar Event →
            </button>
          </div>
        </div>
      </div>

      {/* ── RELATED EVENTS ── */}
      {related.length > 0 && (
        <section style={{ background: "var(--surface)" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <div className="section-label reveal">More {event.category}s</div>
            <h2 className="section-title reveal">
              Related <em>Events</em>
            </h2>
            <div
              className="portfolio-grid reveal reveal-delay-1"
              style={{ marginTop: "2.5rem" }}
            >
              {related.map((item) => (
                <div key={item.id} className="portfolio-card half">
                  <span className="portfolio-always-label">
                    {item.category}
                  </span>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="portfolio-card-img"
                    loading="lazy"
                    onClick={() => navigate(`/portfolio/${item.id}`)}
                    style={{ cursor: "pointer" }}
                  />
                  <div
                    className="portfolio-card-overlay"
                    style={{ opacity: 1 }}
                    onClick={() => navigate(`/portfolio/${item.id}`)}
                  >
                    <div className="portfolio-card-tag">{item.location}</div>
                    <div className="portfolio-card-title">{item.title}</div>
                    <div className="portfolio-card-meta">
                      {item.guests} guests · {item.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
