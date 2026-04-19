import { useNavigate } from "react-router-dom";
import useReveal from "../hooks/useReveal";
import { SERVICES_DATA } from "../data/siteData";

export default function ServicesPage() {
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-eyebrow">What We Offer</div>
        <h1 className="page-hero-title">Our Services</h1>
        <p className="page-hero-sub">
          Six disciplines. One obsession: perfection.
        </p>
      </div>

      {/* Services Grid */}
      <section style={{ background: "var(--black)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="services-grid">
            {SERVICES_DATA.map((svc, i) => (
              <div
                key={svc.id}
                className={`service-card reveal reveal-delay-${(i % 3) + 1}`}
              >
                <div className="service-num">0{svc.id}</div>
                <div className="service-icon-wrap">{svc.icon}</div>
                <div className="service-title">{svc.title}</div>
                <div className="service-desc">{svc.desc}</div>

                {/* Features list */}
                <ul
                  style={{
                    listStyle: "none",
                    marginBottom: "1.5rem",
                  }}
                >
                  {svc.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        fontFamily: "var(--ff-body)",
                        fontSize: "0.82rem",
                        color: "var(--muted)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                        marginBottom: "0.4rem",
                      }}
                    >
                      <span style={{ color: "var(--electric)", fontSize: "0.7rem" }}>✦</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className="service-link"
                  onClick={() => navigate("/contact")}
                >
                  Get a Quote →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process strip */}
      <section style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <div className="reveal">
            <div className="section-label" style={{ justifyContent: "center" }}>
              How We Work
            </div>
            <h2 className="section-title">
              Our <em>Process</em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "2rem",
              marginTop: "3rem",
            }}
          >
            {[
              { step: "01", title: "Discovery", desc: "Deep-dive into your vision, audience, and objectives." },
              { step: "02", title: "Concept", desc: "We present a creative direction and budget breakdown." },
              { step: "03", title: "Planning", desc: "Vendor selection, timeline, and logistics locked in." },
              { step: "04", title: "Delivery", desc: "Flawless execution on the day, with real-time oversight." },
            ].map((p, i) => (
              <div
                key={p.step}
                className={`reveal reveal-delay-${i + 1}`}
                style={{
                  textAlign: "left",
                  borderLeft: "2px solid var(--electric)",
                  paddingLeft: "1.5rem",
                  paddingTop: "0.5rem",
                  paddingBottom: "0.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--ff-display)",
                    fontSize: "2.5rem",
                    color: "var(--border)",
                    lineHeight: 1,
                    marginBottom: "0.5rem",
                  }}
                >
                  {p.step}
                </div>
                <div
                  style={{
                    fontFamily: "var(--ff-serif)",
                    fontSize: "1.1rem",
                    color: "var(--white)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontFamily: "var(--ff-body)",
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    lineHeight: 1.6,
                  }}
                >
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="reveal">
          <div className="section-label" style={{ justifyContent: "center" }}>
            Ready to Begin?
          </div>
          <h2 className="section-title">
            Let's Plan Your <em>Event</em>
          </h2>
          <p className="section-sub">
            Get in touch and receive a tailored proposal within 48 hours.
          </p>
        </div>
        <div className="cta-actions reveal reveal-delay-1" style={{ marginTop: "2.5rem" }}>
          <button className="btn-primary" onClick={() => navigate("/contact")}>
            Request a Quote →
          </button>
        </div>
      </section>
    </div>
  );
}
