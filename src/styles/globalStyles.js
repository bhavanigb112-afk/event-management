export const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --black:       #080810;
  --deep:        #0D0D1A;
  --surface:     #13131F;
  --surface2:    #1A1A2E;
  --border:      rgba(255,255,255,0.07);
  --border-lit:  rgba(255,255,255,0.15);
  --electric:    #C8FF00;
  --electric-dim:#9BBF00;
  --blush:       #FF6B8A;
  --violet:      #8B5CF6;
  --amber:       #F59E0B;
  --white:       #FAFAFA;
  --off-white:   #E8E8F0;
  --muted:       #7A7A9A;
  --smoke:       #4A4A6A;
  --ff-display:  'Bebas Neue', sans-serif;
  --ff-serif:    'DM Serif Display', serif;
  --ff-body:     'Outfit', sans-serif;
  --nav-h:       76px;
  --ease:        cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --transition:  all 0.35s var(--ease);
  --radius:      6px;
}

html { scroll-behavior: smooth; }

body {
  font-family: var(--ff-body);
  background: var(--black);
  color: var(--white);
  overflow-x: hidden;
  line-height: 1.65;
}

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--deep); }
::-webkit-scrollbar-thumb { background: var(--electric); border-radius: 2px; }

/* ─── NAV ─── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  height: var(--nav-h);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 3rem;
  background: rgba(8,8,16,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  transition: var(--transition);
}
.nav.scrolled { border-bottom-color: var(--border-lit); box-shadow: 0 8px 40px rgba(0,0,0,0.6); }
.nav-logo {
  font-family: var(--ff-display);
  font-size: 1.7rem; letter-spacing: 0.05em;
  color: var(--white); cursor: pointer;
  display: flex; align-items: center; gap: 0.4rem;
}
.nav-logo-dot { color: var(--electric); }
.nav-links { display: flex; gap: 2.5rem; list-style: none; }
.nav-links a {
  font-family: var(--ff-body); font-size: 0.78rem; font-weight: 500;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--muted); text-decoration: none; transition: var(--transition);
  position: relative;
}
.nav-links a::after {
  content: ''; position: absolute; bottom: -3px; left: 0;
  width: 0; height: 1.5px; background: var(--electric); transition: var(--transition);
}
.nav-links a:hover, .nav-links a.active { color: var(--white); }
.nav-links a:hover::after, .nav-links a.active::after { width: 100%; }
.nav-cta {
  background: var(--electric); color: var(--black);
  border: none; padding: 0.55rem 1.4rem; border-radius: 3px;
  font-family: var(--ff-body); font-size: 0.75rem; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  cursor: pointer; transition: var(--transition);
}
.nav-cta:hover { background: var(--off-white); transform: translateY(-1px); }

/* ─── HAMBURGER ─── */
.hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 4px; }
.hamburger span { width: 22px; height: 1.5px; background: var(--white); transition: var(--transition); display: block; }
.hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(4.5px, 4.5px); }
.hamburger.open span:nth-child(2) { opacity: 0; }
.hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(4.5px, -4.5px); }

/* ─── HERO ─── */
.hero {
  min-height: 100vh; padding-top: var(--nav-h);
  position: relative; display: flex; align-items: center;
  overflow: hidden;
}

/* ── Video Background ── */
.hero-video-wrap {
  position: absolute; inset: 0; z-index: 0;
  overflow: hidden;
}
.hero-video {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  min-width: 100%; min-height: 100%;
  width: auto; height: auto;
  object-fit: cover;
}
/* Fallback shown while video loads / if video fails */
.hero-video-fallback {
  position: absolute; inset: 0;
  background: url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80') center/cover;
  z-index: -1;
}

.hero-overlay {
  position: absolute; inset: 0; z-index: 1;
  background: linear-gradient(135deg, rgba(8,8,16,0.92) 0%, rgba(8,8,16,0.70) 50%, rgba(8,8,16,0.50) 100%);
}
.hero-grid-lines {
  position: absolute; inset: 0; z-index: 2; opacity: 0.025;
  background-image:
    linear-gradient(var(--white) 1px, transparent 1px),
    linear-gradient(90deg, var(--white) 1px, transparent 1px);
  background-size: 80px 80px;
}
.hero-content {
  position: relative; z-index: 3;
  padding: 0 3rem; max-width: 900px;
}
.hero-label {
  display: inline-flex; align-items: center; gap: 0.7rem;
  font-family: var(--ff-body); font-size: 0.72rem; font-weight: 600;
  letter-spacing: 0.25em; text-transform: uppercase;
  color: var(--electric); margin-bottom: 1.8rem;
  animation: slideIn 0.7s ease both;
}
.hero-label::before { content: ''; width: 32px; height: 1.5px; background: var(--electric); }
.hero-title {
  font-family: var(--ff-display);
  font-size: clamp(4rem, 10vw, 9rem);
  line-height: 0.9; letter-spacing: 0.02em;
  color: var(--white); margin-bottom: 1rem;
  animation: slideIn 0.7s 0.1s ease both;
}
.hero-title-accent { color: var(--electric); display: block; }
.hero-subtitle {
  font-family: var(--ff-serif); font-style: italic;
  font-size: clamp(1.1rem, 2vw, 1.4rem);
  color: var(--off-white); opacity: 0.75;
  max-width: 520px; margin-bottom: 2.5rem; line-height: 1.6;
  animation: slideIn 0.7s 0.2s ease both;
}
.hero-actions {
  display: flex; gap: 1rem; flex-wrap: wrap;
  animation: slideIn 0.7s 0.3s ease both;
}
.btn-primary {
  background: var(--electric); color: var(--black);
  border: none; padding: 0.9rem 2.2rem; border-radius: 3px;
  font-family: var(--ff-body); font-size: 0.8rem; font-weight: 600;
  letter-spacing: 0.12em; text-transform: uppercase;
  cursor: pointer; transition: var(--transition);
  display: inline-flex; align-items: center; gap: 0.5rem;
  text-decoration: none;
}
.btn-primary:hover { background: var(--off-white); transform: translateY(-2px); box-shadow: 0 10px 30px rgba(200,255,0,0.25); }
.btn-ghost {
  background: transparent; color: var(--white);
  border: 1px solid var(--border-lit);
  padding: 0.9rem 2.2rem; border-radius: 3px;
  font-family: var(--ff-body); font-size: 0.8rem; font-weight: 500;
  letter-spacing: 0.12em; text-transform: uppercase;
  cursor: pointer; transition: var(--transition);
  display: inline-flex; align-items: center; gap: 0.5rem;
  text-decoration: none;
}
.btn-ghost:hover { border-color: var(--electric); color: var(--electric); transform: translateY(-2px); }

.hero-stats {
  position: absolute; bottom: 3rem; left: 3rem; right: 3rem; z-index: 3;
  display: flex; gap: 3rem;
  animation: slideIn 0.7s 0.5s ease both;
}
.hero-stat-item { border-left: 2px solid var(--electric); padding-left: 1rem; }
.hero-stat-num { font-family: var(--ff-display); font-size: 2.2rem; color: var(--white); line-height: 1; }
.hero-stat-label { font-family: var(--ff-body); font-size: 0.72rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-top: 0.2rem; }

@keyframes slideIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

/* ─── CATEGORY STRIP ─── */
.category-strip { background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 0 3rem; overflow-x: auto; }
.category-strip::-webkit-scrollbar { display: none; }
.category-track { display: flex; gap: 0; min-width: max-content; }
.category-item {
  display: flex; align-items: center; gap: 1rem;
  padding: 1.4rem 2.5rem; cursor: pointer; transition: var(--transition);
  border-right: 1px solid var(--border);
  font-family: var(--ff-body); font-size: 0.8rem; font-weight: 500;
  letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted);
  white-space: nowrap;
}
.category-item:first-child { border-left: 1px solid var(--border); }
.category-item:hover, .category-item.active { color: var(--white); background: rgba(200,255,0,0.05); }
.category-item.active { border-bottom: 2px solid var(--electric); }
.category-icon { font-size: 1.2rem; }

/* ─── SECTION COMMONS ─── */
section { padding: 7rem 3rem; }
.section-label {
  font-family: var(--ff-body); font-size: 0.7rem; font-weight: 600;
  letter-spacing: 0.25em; text-transform: uppercase;
  color: var(--electric); margin-bottom: 1rem;
  display: flex; align-items: center; gap: 0.8rem;
}
.section-label::before { content: ''; width: 28px; height: 1.5px; background: var(--electric); }
.section-title {
  font-family: var(--ff-display);
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 0.95; letter-spacing: 0.02em;
  color: var(--white); margin-bottom: 1rem;
}
.section-title em { font-family: var(--ff-serif); font-style: italic; color: var(--electric); }
.section-sub {
  font-family: var(--ff-body); font-size: 1rem;
  color: var(--muted); max-width: 500px; line-height: 1.7;
}
.section-header { margin-bottom: 4rem; }

/* ─── MARQUEE ─── */
.marquee-wrap { background: var(--electric); padding: 0.9rem 0; overflow: hidden; }
.marquee-track {
  display: flex; gap: 0; animation: marquee 30s linear infinite; white-space: nowrap;
}
.marquee-item {
  font-family: var(--ff-display); font-size: 1rem; letter-spacing: 0.1em;
  color: var(--black); padding: 0 2rem;
  display: flex; align-items: center; gap: 1.5rem;
}
.marquee-sep { width: 6px; height: 6px; background: var(--black); border-radius: 50%; opacity: 0.4; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* ─── SERVICE CARDS ─── */
.services-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px,1fr)); gap: 1.5px; }
.service-card {
  background: var(--surface); padding: 2.8rem 2.2rem;
  border: 1px solid var(--border);
  transition: var(--transition); position: relative; overflow: hidden;
  cursor: pointer;
}
.service-card::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(200,255,0,0.04) 0%, transparent 60%);
  opacity: 0; transition: var(--transition);
}
.service-card:hover { border-color: var(--border-lit); transform: translateY(-4px); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
.service-card:hover::before { opacity: 1; }
.service-num {
  font-family: var(--ff-display); font-size: 4rem; line-height: 1;
  color: var(--border); margin-bottom: 1.5rem; transition: var(--transition);
}
.service-card:hover .service-num { color: rgba(200,255,0,0.15); }
.service-icon-wrap {
  width: 52px; height: 52px; border-radius: var(--radius);
  background: rgba(200,255,0,0.08); border: 1px solid rgba(200,255,0,0.15);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.5rem; margin-bottom: 1.5rem; transition: var(--transition);
}
.service-card:hover .service-icon-wrap { background: rgba(200,255,0,0.15); }
.service-title { font-family: var(--ff-serif); font-size: 1.4rem; color: var(--white); margin-bottom: 0.8rem; }
.service-desc { font-family: var(--ff-body); font-size: 0.92rem; color: var(--muted); line-height: 1.7; margin-bottom: 1.5rem; }
.service-link {
  font-family: var(--ff-body); font-size: 0.75rem; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase; color: var(--electric);
  display: flex; align-items: center; gap: 0.5rem; transition: var(--transition);
  cursor: pointer; background: none; border: none; padding: 0;
}
.service-link:hover { gap: 1rem; }

/* ─── PORTFOLIO GRID ─── */
.portfolio-filters { display: flex; gap: 0.8rem; margin-bottom: 3rem; flex-wrap: wrap; }
.filter-btn {
  padding: 0.5rem 1.4rem; border: 1px solid var(--border); border-radius: 2px;
  background: transparent; font-family: var(--ff-body); font-size: 0.75rem;
  font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--muted); cursor: pointer; transition: var(--transition);
}
.filter-btn:hover, .filter-btn.active { background: var(--electric); color: var(--black); border-color: var(--electric); }
.portfolio-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 1rem; }
.portfolio-card {
  position: relative; overflow: hidden; border-radius: var(--radius);
  cursor: pointer; background: var(--surface);
}
.portfolio-card.wide { grid-column: span 7; }
.portfolio-card.tall { grid-column: span 5; grid-row: span 2; }
.portfolio-card.half { grid-column: span 6; }
.portfolio-card.third { grid-column: span 4; }
.portfolio-card.full { grid-column: span 12; }
.portfolio-card-img { width: 100%; height: 100%; min-height: 280px; object-fit: cover; transition: transform 0.6s var(--ease); display: block; }
.portfolio-card:hover .portfolio-card-img { transform: scale(1.06); }
.portfolio-card-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(8,8,16,0.95) 0%, rgba(8,8,16,0.3) 50%, transparent 100%);
  display: flex; flex-direction: column; justify-content: flex-end;
  padding: 2rem; opacity: 0; transition: var(--transition);
}
.portfolio-card:hover .portfolio-card-overlay { opacity: 1; }
.portfolio-card-tag {
  font-family: var(--ff-body); font-size: 0.65rem; font-weight: 600;
  letter-spacing: 0.15em; text-transform: uppercase;
  color: var(--electric); margin-bottom: 0.4rem;
}
.portfolio-card-title { font-family: var(--ff-serif); font-size: 1.3rem; color: var(--white); margin-bottom: 0.3rem; }
.portfolio-card-meta { font-family: var(--ff-body); font-size: 0.78rem; color: var(--muted); }
.portfolio-always-label {
  position: absolute; top: 1rem; left: 1rem;
  background: rgba(8,8,16,0.8); border: 1px solid var(--border-lit);
  backdrop-filter: blur(8px);
  font-family: var(--ff-body); font-size: 0.65rem; font-weight: 600;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--electric); padding: 0.3rem 0.8rem; border-radius: 2px;
}

/* ─── EVENT DETAIL ─── */
.event-detail-hero { position: relative; height: 60vh; overflow: hidden; margin-top: var(--nav-h); }
.event-detail-hero-img { width: 100%; height: 100%; object-fit: cover; }
.event-detail-hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, var(--black) 0%, transparent 60%);
}
.event-detail-hero-content {
  position: absolute; bottom: 3rem; left: 3rem; right: 3rem;
}
.event-detail-tag {
  display: inline-block; background: var(--electric); color: var(--black);
  font-family: var(--ff-body); font-size: 0.68rem; font-weight: 600;
  letter-spacing: 0.15em; text-transform: uppercase;
  padding: 0.35rem 1rem; border-radius: 2px; margin-bottom: 1rem;
}
.event-detail-title { font-family: var(--ff-display); font-size: clamp(2.5rem, 6vw, 5rem); color: var(--white); line-height: 0.95; }
.event-detail-body { display: grid; grid-template-columns: 1fr 380px; gap: 5rem; max-width: 1200px; margin: 0 auto; padding: 5rem 3rem; }
.event-photo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.event-photo-grid img { width: 100%; border-radius: var(--radius); object-fit: cover; }
.event-photo-grid img:first-child { grid-column: span 2; height: 320px; }
.event-photo-grid img:not(:first-child) { height: 220px; }
.event-sidebar { }
.event-meta-item { padding: 1.2rem 0; border-bottom: 1px solid var(--border); }
.event-meta-label { font-family: var(--ff-body); font-size: 0.68rem; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; color: var(--electric); margin-bottom: 0.3rem; }
.event-meta-val { font-family: var(--ff-body); font-size: 0.95rem; color: var(--off-white); }
.event-client-quote {
  background: var(--surface); border: 1px solid var(--border);
  border-left: 3px solid var(--electric);
  padding: 2rem; border-radius: var(--radius); margin-top: 2rem;
}
.event-quote-text { font-family: var(--ff-serif); font-style: italic; font-size: 1.05rem; color: var(--off-white); line-height: 1.7; margin-bottom: 1rem; }
.event-quote-author { font-family: var(--ff-body); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; color: var(--muted); }
.event-desc { font-family: var(--ff-body); font-size: 0.98rem; color: var(--muted); line-height: 1.8; margin-bottom: 2rem; }

/* ─── TESTIMONIALS ─── */
.testimonials-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px,1fr)); gap: 1.5rem; }
.testimonial-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 2.2rem;
  transition: var(--transition); position: relative;
}
.testimonial-card:hover { border-color: var(--border-lit); transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,0,0,0.4); }
.testimonial-quote-icon { font-size: 2.5rem; color: var(--electric); opacity: 0.4; margin-bottom: 1rem; line-height: 1; font-family: Georgia, serif; }
.testimonial-text { font-family: var(--ff-serif); font-style: italic; font-size: 1rem; color: var(--off-white); line-height: 1.75; margin-bottom: 1.8rem; }
.testimonial-footer { display: flex; align-items: center; gap: 1rem; }
.testimonial-avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid var(--border-lit); flex-shrink: 0; }
.testimonial-author-name { font-family: var(--ff-body); font-size: 0.9rem; font-weight: 600; color: var(--white); }
.testimonial-author-meta { font-family: var(--ff-body); font-size: 0.72rem; color: var(--muted); margin-top: 0.1rem; }
.testimonial-tag {
  position: absolute; top: 1.5rem; right: 1.5rem;
  font-family: var(--ff-body); font-size: 0.62rem; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  padding: 0.25rem 0.7rem; border-radius: 2px;
}
.tag-wedding { background: rgba(255,107,138,0.15); color: var(--blush); border: 1px solid rgba(255,107,138,0.25); }
.tag-corporate { background: rgba(200,255,0,0.1); color: var(--electric); border: 1px solid rgba(200,255,0,0.2); }
.tag-concert { background: rgba(139,92,246,0.15); color: var(--violet); border: 1px solid rgba(139,92,246,0.25); }
.tag-gala { background: rgba(245,158,11,0.15); color: var(--amber); border: 1px solid rgba(245,158,11,0.25); }
.testimonial-stars { color: var(--electric); font-size: 0.85rem; letter-spacing: 2px; margin-bottom: 1rem; }

/* ─── TEAM ─── */
.team-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px,1fr)); gap: 2rem; }
.team-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); overflow: hidden; transition: var(--transition);
  cursor: pointer;
}
.team-card:hover { border-color: var(--border-lit); transform: translateY(-4px); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
.team-card-img-wrap { position: relative; height: 300px; overflow: hidden; }
.team-card-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s var(--ease); }
.team-card:hover .team-card-img { transform: scale(1.05); }
.team-card-img-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(8,8,16,0.8) 0%, transparent 50%);
}
.team-card-body { padding: 1.5rem; }
.team-card-name { font-family: var(--ff-serif); font-size: 1.2rem; color: var(--white); margin-bottom: 0.2rem; }
.team-card-role {
  font-family: var(--ff-body); font-size: 0.72rem; font-weight: 600;
  letter-spacing: 0.12em; text-transform: uppercase; color: var(--electric); margin-bottom: 0.8rem;
}
.team-card-desc { font-family: var(--ff-body); font-size: 0.88rem; color: var(--muted); line-height: 1.6; margin-bottom: 1.2rem; }
.team-card-events { font-family: var(--ff-body); font-size: 0.78rem; color: var(--smoke); }
.team-card-events strong { color: var(--white); font-weight: 600; }
.team-social { display: flex; gap: 0.6rem; margin-top: 1rem; }
.team-social-btn {
  width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid var(--border); background: none;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.8rem; color: var(--muted); cursor: pointer; transition: var(--transition);
}
.team-social-btn:hover { border-color: var(--electric); color: var(--electric); }

/* ─── CONTACT / CTA SECTION ─── */
.cta-section {
  background: var(--surface); border-top: 1px solid var(--border);
  text-align: center; padding: 7rem 3rem;
}
.cta-section .section-title { max-width: 700px; margin: 0 auto 1rem; }
.cta-section .section-sub { margin: 0 auto 3rem; text-align: center; }
.cta-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; max-width: 1100px; margin: 0 auto; }
.form-group { margin-bottom: 1.4rem; }
.form-label { font-family: var(--ff-body); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; color: var(--muted); display: block; margin-bottom: 0.5rem; }
.form-input, .form-select, .form-textarea {
  width: 100%; padding: 0.8rem 1rem; border: 1px solid var(--border);
  background: var(--surface2); border-radius: var(--radius);
  font-family: var(--ff-body); font-size: 0.95rem; color: var(--white);
  transition: var(--transition); outline: none;
}
.form-input:focus, .form-select:focus, .form-textarea:focus {
  border-color: var(--electric); box-shadow: 0 0 0 3px rgba(200,255,0,0.08);
}
.form-select { cursor: pointer; }
.form-select option { background: var(--surface2); }
.form-textarea { height: 130px; resize: vertical; }
.form-input::placeholder, .form-textarea::placeholder { color: var(--smoke); }
.contact-info { }
.contact-info-item { display: flex; gap: 1rem; margin-bottom: 2rem; }
.contact-info-icon {
  width: 44px; height: 44px; border-radius: var(--radius);
  background: rgba(200,255,0,0.08); border: 1px solid rgba(200,255,0,0.15);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; flex-shrink: 0; margin-top: 2px;
}
.contact-info-label { font-family: var(--ff-body); font-size: 0.68rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--electric); margin-bottom: 0.2rem; }
.contact-info-val { font-family: var(--ff-body); font-size: 0.95rem; color: var(--off-white); line-height: 1.5; }

/* ─── FOOTER ─── */
.footer { background: var(--deep); border-top: 1px solid var(--border); padding: 4rem 3rem 2rem; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1.2fr; gap: 3rem; max-width: 1200px; margin: 0 auto 3rem; }
.footer-brand { font-family: var(--ff-display); font-size: 1.4rem; color: var(--white); margin-bottom: 0.8rem; }
.footer-brand span { color: var(--electric); }
.footer-desc { font-family: var(--ff-body); font-size: 0.88rem; color: var(--muted); line-height: 1.7; max-width: 240px; }
.footer-heading { font-family: var(--ff-body); font-size: 0.68rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--electric); margin-bottom: 1.2rem; }
.footer-links { list-style: none; }
.footer-links li { margin-bottom: 0.6rem; }
.footer-links a { font-family: var(--ff-body); font-size: 0.88rem; color: var(--muted); text-decoration: none; transition: var(--transition); }
.footer-links a:hover { color: var(--white); }
.footer-bottom { border-top: 1px solid var(--border); padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto; font-family: var(--ff-body); font-size: 0.72rem; color: var(--smoke); }
.footer-social { display: flex; gap: 0.6rem; }
.footer-social-btn {
  width: 34px; height: 34px; border-radius: 50%;
  border: 1px solid var(--border); background: none;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.8rem; color: var(--muted); cursor: pointer; transition: var(--transition);
}
.footer-social-btn:hover { border-color: var(--electric); color: var(--electric); background: rgba(200,255,0,0.06); }

/* ─── PAGE WRAPPER ─── */
.page { padding-top: var(--nav-h); min-height: 100vh; }
.page-hero {
  background: linear-gradient(135deg, var(--deep) 0%, var(--surface) 100%);
  border-bottom: 1px solid var(--border);
  padding: 5rem 3rem 4rem; position: relative; overflow: hidden;
}
.page-hero::after {
  content: ''; position: absolute; top: -50%; right: -10%;
  width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, rgba(200,255,0,0.04) 0%, transparent 70%);
  pointer-events: none;
}
.page-hero-eyebrow { font-family: var(--ff-body); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.25em; text-transform: uppercase; color: var(--electric); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.7rem; }
.page-hero-eyebrow::before { content: ''; width: 28px; height: 1.5px; background: var(--electric); }
.page-hero-title { font-family: var(--ff-display); font-size: clamp(2.5rem, 6vw, 5rem); color: var(--white); line-height: 0.95; margin-bottom: 0.8rem; }
.page-hero-sub { font-family: var(--ff-serif); font-style: italic; font-size: 1.1rem; color: var(--muted); }

/* ─── SCROLL REVEAL ─── */
.reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
.reveal-delay-3 { transition-delay: 0.3s; }
.reveal-delay-4 { transition-delay: 0.4s; }

/* ─── RESPONSIVE ─── */
@media (max-width: 1024px) {
  .portfolio-grid { grid-template-columns: 1fr 1fr; }
  .portfolio-card.wide, .portfolio-card.tall, .portfolio-card.half, .portfolio-card.third, .portfolio-card.full { grid-column: span 1; grid-row: span 1; }
  .event-detail-body { grid-template-columns: 1fr; gap: 3rem; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 900px) {
  .nav-links { display: none; }
  .hamburger { display: flex; }
  .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
  .hero-stats { gap: 1.5rem; }
}
@media (max-width: 600px) {
  section { padding: 4rem 1.5rem; }
  .nav { padding: 0 1.5rem; }
  .hero-content { padding: 0 1.5rem; }
  .hero-stats { left: 1.5rem; right: 1.5rem; flex-wrap: wrap; gap: 1.5rem; }
  .footer { padding: 3rem 1.5rem 1.5rem; }
  .footer-grid { grid-template-columns: 1fr; }
  .footer-bottom { flex-direction: column; gap: 1rem; text-align: center; }
  .portfolio-grid { grid-template-columns: 1fr; }
  .team-grid { grid-template-columns: 1fr; }
  .testimonials-grid { grid-template-columns: 1fr; }
}
`;
