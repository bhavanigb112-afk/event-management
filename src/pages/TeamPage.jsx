import useReveal from "../hooks/useReveal";
import { TEAM_DATA } from "../data/siteData";
import { useNavigate } from "react-router-dom";

const SOCIAL_ICONS = {
  in: "💼",
  ig: "📷",
  tw: "🐦",
  pi: "📌",
  be: "🎨",
};

export default function TeamPage() {
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-eyebrow">The People</div>
        <h1 className="page-hero-title">Our Team</h1>
        <p className="page-hero-sub">
          Six specialists. One shared obsession with extraordinary events.
        </p>
      </div>

      {/* Team Grid */}
      <section style={{ background: "var(--black)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-header reveal" style={{ maxWidth: "600px" }}>
            <div className="section-label">Who We Are</div>
            <h2 className="section-title">
              Meet the <em>Architects</em>
            </h2>
            <p className="section-sub" style={{ marginTop: "1rem" }}>
              Trained across the world's best events, hospitality, and design
              institutions — united by a love for the craft.
            </p>
          </div>

          <div className="team-grid">
            {TEAM_DATA.map((member, i) => (
              <div
                key={member.id}
                className={`team-card reveal reveal-delay-${(i % 3) + 1}`}
              >
                <div className="team-card-img-wrap">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="team-card-img"
                    loading="lazy"
                  />
                  <div className="team-card-img-overlay" />
                </div>

                <div className="team-card-body">
                  <div className="team-card-name">{member.name}</div>
                  <div className="team-card-role">{member.role}</div>
                  <div className="team-card-desc">{member.desc}</div>
                  <div className="team-card-events">
                    <strong>{member.events}</strong> events delivered ·{" "}
                    {member.speciality}
                  </div>

                  <div className="team-social">
                    {member.socials.map((s) => (
                      <button
                        key={s}
                        className="team-social-btn"
                        title={s}
                        aria-label={s}
                      >
                        {SOCIAL_ICONS[s] || "🔗"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture strip */}
      <section
        style={{
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <div className="reveal">
            <div
              className="section-label"
              style={{ justifyContent: "center" }}
            >
              Why We Do This
            </div>
            <h2 className="section-title">
              Our <em>Culture</em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "2rem",
              marginTop: "3rem",
            }}
          >
            {[
              {
                icon: "🎯",
                title: "Obsessive Craft",
                desc: "We believe the difference between good and legendary is attention to what others ignore.",
              },
              {
                icon: "🤝",
                title: "Deep Partnership",
                desc: "Every client becomes a collaborator. We don't deliver events — we co-create them.",
              },
              {
                icon: "🌏",
                title: "Global Perspective",
                desc: "Our team has worked across four continents, bringing world-class benchmarks to every project.",
              },
              {
                icon: "✨",
                title: "No Compromise",
                desc: "Budget constraints require creativity, never quality. We find a way, always.",
              },
            ].map((c, i) => (
              <div
                key={c.title}
                className={`reveal reveal-delay-${i + 1}`}
                style={{
                  background: "var(--surface2)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  padding: "2rem",
                  textAlign: "left",
                }}
              >
                <div style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
                  {c.icon}
                </div>
                <div
                  style={{
                    fontFamily: "var(--ff-serif)",
                    fontSize: "1.1rem",
                    color: "var(--white)",
                    marginBottom: "0.6rem",
                  }}
                >
                  {c.title}
                </div>
                <div
                  style={{
                    fontFamily: "var(--ff-body)",
                    fontSize: "0.88rem",
                    color: "var(--muted)",
                    lineHeight: 1.65,
                  }}
                >
                  {c.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join us CTA */}
      <section className="cta-section">
        <div className="reveal">
          <div
            className="section-label"
            style={{ justifyContent: "center" }}
          >
            Careers
          </div>
          <h2 className="section-title">
            Join the <em>Team</em>
          </h2>
          <p className="section-sub">
            We're always looking for exceptional people who care deeply about
            their craft. If that sounds like you, get in touch.
          </p>
        </div>
        <div
          className="cta-actions reveal reveal-delay-1"
          style={{ marginTop: "2.5rem" }}
        >
          <button
            className="btn-primary"
            onClick={() => navigate("/contact")}
          >
            Say Hello →
          </button>
        </div>
      </section>
    </div>
  );
}
