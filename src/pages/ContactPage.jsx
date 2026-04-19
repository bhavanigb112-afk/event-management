import { useState } from "react";
import useReveal from "../hooks/useReveal";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  date: "",
  budget: "",
  guests: "",
  message: "",
};

const EVENT_TYPES = [
  "Wedding",
  "Corporate Summit",
  "Concert / Festival",
  "Charity Gala",
  "Brand Launch",
  "Birthday / Milestone",
  "Other",
];

const BUDGET_RANGES = [
  "Under ₹5 Lakhs",
  "₹5–15 Lakhs",
  "₹15–50 Lakhs",
  "₹50 Lakhs–1 Crore",
  "Above ₹1 Crore",
];

const CONTACT_INFO = [
  { icon: "📍", label: "Studio", val: "12, Studio Lane, Bandra West\nMumbai 400050" },
  { icon: "📞", label: "Phone", val: "+91 98200 12345" },
  { icon: "✉️", label: "Email", val: "hello@eventflow.in" },
  { icon: "🕐", label: "Hours", val: "Mon–Sat: 9:00 AM – 7:00 PM" },
];

export default function ContactPage() {
  useReveal();
  const [form, setForm] = useState(INITIAL_FORM);
  const [sent, setSent] = useState(false);

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-eyebrow">Let's Talk</div>
        <h1 className="page-hero-title">Contact Us</h1>
        <p className="page-hero-sub">
          Tell us about your event — we'll get back within 24 hours.
        </p>
      </div>

      <section style={{ background: "var(--black)" }}>
        <div className="contact-grid">
          {/* ── FORM ── */}
          <div className="reveal">
            <div className="section-label">Request a Proposal</div>
            <h2 className="section-title" style={{ marginBottom: "2rem" }}>
              Plan Your <em>Event</em>
            </h2>

            {sent && (
              <div
                style={{
                  background: "rgba(200,255,0,0.08)",
                  border: "1px solid rgba(200,255,0,0.3)",
                  borderRadius: "var(--radius)",
                  padding: "1rem 1.2rem",
                  marginBottom: "1.5rem",
                  fontFamily: "var(--ff-body)",
                  fontSize: "0.88rem",
                  color: "var(--electric)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                }}
              >
                ✓ Message sent! We'll reply within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Name + Email */}
              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
              >
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input
                    className="form-input"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Kavya Sharma"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    className="form-input"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@email.com"
                    required
                  />
                </div>
              </div>

              {/* Phone + Event Type */}
              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
              >
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    className="form-input"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+91 98xxx xxxxx"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Event Type</label>
                  <select
                    className="form-select"
                    value={form.eventType}
                    onChange={update("eventType")}
                    required
                  >
                    <option value="">Select type</option>
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date + Guests */}
              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
              >
                <div className="form-group">
                  <label className="form-label">Event Date</label>
                  <input
                    className="form-input"
                    type="date"
                    value={form.date}
                    onChange={update("date")}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Expected Guests</label>
                  <input
                    className="form-input"
                    type="number"
                    value={form.guests}
                    onChange={update("guests")}
                    placeholder="e.g. 200"
                    min="1"
                  />
                </div>
              </div>

              {/* Budget */}
              <div className="form-group">
                <label className="form-label">Approximate Budget</label>
                <select
                  className="form-select"
                  value={form.budget}
                  onChange={update("budget")}
                >
                  <option value="">Select budget range</option>
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="form-group">
                <label className="form-label">Tell Us About Your Vision</label>
                <textarea
                  className="form-textarea"
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Describe your dream event — theme, vibe, must-haves..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Submit Enquiry →
              </button>
            </form>
          </div>

          {/* ── INFO ── */}
          <div className="reveal reveal-delay-2 contact-info">
            <div className="section-label">Find Us</div>
            <h2 className="section-title" style={{ marginBottom: "2rem" }}>
              Get in <em>Touch</em>
            </h2>

            {CONTACT_INFO.map((info) => (
              <div key={info.label} className="contact-info-item">
                <div className="contact-info-icon">{info.icon}</div>
                <div>
                  <div className="contact-info-label">{info.label}</div>
                  <div
                    className="contact-info-val"
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {info.val}
                  </div>
                </div>
              </div>
            ))}

            {/* Trust badges */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "1.8rem",
                marginTop: "2.5rem",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--ff-body)",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--electric)",
                  marginBottom: "1.2rem",
                }}
              >
                Why EventFlow
              </div>
              {[
                "Proposal within 24 hours",
                "Free initial consultation",
                "Dedicated account manager",
                "100% satisfaction guarantee",
              ].map((b) => (
                <div
                  key={b}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.7rem",
                    marginBottom: "0.7rem",
                    fontFamily: "var(--ff-body)",
                    fontSize: "0.88rem",
                    color: "var(--off-white)",
                  }}
                >
                  <span style={{ color: "var(--electric)", fontSize: "0.75rem" }}>✦</span>
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
