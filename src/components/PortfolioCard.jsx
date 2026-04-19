import { useNavigate } from "react-router-dom";

export default function PortfolioCard({ item, layout }) {
  const navigate = useNavigate();

  const tagClass =
    item.tag === "wedding"
      ? "tag-wedding"
      : item.tag === "corporate"
      ? "tag-corporate"
      : item.tag === "concert"
      ? "tag-concert"
      : "tag-gala";

  return (
    <div
      className={`portfolio-card ${layout || item.layout || "half"}`}
      onClick={() => navigate(`/portfolio/${item.id}`)}
    >
      <span className={`portfolio-always-label ${tagClass}`}>
        {item.category}
      </span>
      <img
        src={item.img}
        alt={item.title}
        className="portfolio-card-img"
        loading="lazy"
      />
      <div className="portfolio-card-overlay">
        <div className="portfolio-card-tag">{item.location}</div>
        <div className="portfolio-card-title">{item.title}</div>
        <div className="portfolio-card-meta">
          {item.guests} guests · {item.year}
        </div>
      </div>
    </div>
  );
}
