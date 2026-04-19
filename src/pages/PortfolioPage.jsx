import { useState } from "react";
import useReveal from "../hooks/useReveal";
import PortfolioCard from "../components/PortfolioCard";
import { PORTFOLIO_ITEMS, CATEGORIES } from "../data/siteData";

export default function PortfolioPage() {
  useReveal();
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.tag === activeFilter);

  // Layout assignment for masonry-ish grid
  const LAYOUTS = ["wide", "tall", "half", "half", "third", "third", "third"];

  return (
    <div className="page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-eyebrow">Our Work</div>
        <h1 className="page-hero-title">Portfolio</h1>
        <p className="page-hero-sub">
          Every event tells a story. Here are some of ours.
        </p>
      </div>

      <section style={{ background: "var(--black)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          {/* Filter tabs */}
          <div className="portfolio-filters reveal">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeFilter === cat.id ? "active" : ""}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>

          {/* Stats row */}
          <div
            className="reveal reveal-delay-1"
            style={{
              display: "flex",
              gap: "2rem",
              marginBottom: "3rem",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "var(--ff-body)",
                fontSize: "0.82rem",
                color: "var(--muted)",
              }}
            >
              Showing{" "}
              <strong style={{ color: "var(--electric)" }}>
                {filtered.length}
              </strong>{" "}
              events
            </span>
          </div>

          {/* Portfolio grid */}
          {filtered.length > 0 ? (
            <div className="portfolio-grid reveal reveal-delay-2">
              {filtered.map((item, i) => (
                <PortfolioCard
                  key={item.id}
                  item={item}
                  layout={LAYOUTS[i % LAYOUTS.length]}
                />
              ))}
            </div>
          ) : (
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
              No events in this category yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
