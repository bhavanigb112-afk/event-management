<<<<<<< HEAD
# ✦ EventFlow — Event Management Agency Website

A dynamic, dark-luxury event agency website built with **React + Vite + React Router v6**.

Inspired by the cinematic, full-screen visual storytelling style of agencies like IMAGEIN Portugal.

---

## 📁 Project Structure

```
eventflow/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx                    # App entry — wraps with BrowserRouter
    ├── App.jsx                     # Routes + ScrollToTop
    │
    ├── styles/
    │   └── globalStyles.js         # Full CSS (dark luxury, electric accent)
    │
    ├── data/
    │   └── siteData.js             # All content: services, portfolio,
    │                               # testimonials, team, categories
    │
    ├── hooks/
    │   └── useReveal.js            # IntersectionObserver scroll-reveal hook
    │
    ├── components/
    │   ├── Navbar.jsx              # Fixed nav with NavLink (React Router)
    │   ├── Footer.jsx              # Footer with Link (React Router)
    │   └── PortfolioCard.jsx       # Reusable portfolio grid card
    │
    └── pages/
        ├── HomePage.jsx            # Hero, category strip, marquee, previews
        ├── ServicesPage.jsx        # Full service cards + process steps
        ├── PortfolioPage.jsx       # Filterable event gallery
        ├── EventDetailPage.jsx     # Full photo grid, description, client quote
        ├── TestimonialsPage.jsx    # Filterable review cards with event tags
        ├── TeamPage.jsx            # Planner profile cards + culture section
        └── ContactPage.jsx         # Enquiry form + contact info + trust badges
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

---

## 🔧 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI library |
| React Router DOM | v6 | Client-side routing |
| Vite | 5 | Build tool & dev server |

No external CSS frameworks. All styling is plain CSS injected via `globalStyles.js`.

---

## 🗺️ Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/services` | Services |
| `/portfolio` | Portfolio (filterable gallery) |
| `/portfolio/:id` | Event Detail (photo grid + client quote) |
| `/testimonials` | Testimonials |
| `/team` | Team |
| `/contact` | Contact & Enquiry Form |

---

## 🎨 Design System

**Aesthetic:** Dark luxury editorial — cinematic black backgrounds, electric lime accent (`#C8FF00`), DM Serif Display + Bebas Neue + Outfit typefaces.

**CSS Custom Properties** (in `src/styles/globalStyles.js`):

```css
--black:      #080810;   /* page background */
--surface:    #13131F;   /* card backgrounds */
--electric:   #C8FF00;   /* primary accent */
--blush:      #FF6B8A;   /* wedding tag */
--violet:     #8B5CF6;   /* concert tag */
--amber:      #F59E0B;   /* gala tag */
--white:      #FAFAFA;   /* text */
--muted:      #7A7A9A;   /* secondary text */
```

Change `--electric` to instantly retheme the entire site.

---

## ✏️ Customising Content

All content lives in **`src/data/siteData.js`**:

| Export | Description |
|--------|-------------|
| `SERVICES_DATA` | 6 service cards with features list |
| `PORTFOLIO_ITEMS` | 7 event entries with photos + client quotes |
| `TESTIMONIALS_DATA` | 6 client reviews with event type tags |
| `TEAM_DATA` | 6 team member profiles |
| `CATEGORIES` | Filter tabs for portfolio + home strip |
| `MARQUEE_ITEMS` | Scrolling ticker text |

---

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour |
|------------|-----------|
| `> 1024px` | Full desktop masonry grid layout |
| `≤ 1024px` | 2-col portfolio grid, stacked event detail |
| `≤ 900px` | Hamburger menu, stacked contact grid |
| `≤ 600px` | Single-column everything, reduced padding |
=======
# event-management
bgb
>>>>>>> 0d37b892269a972e1bab2b1fc06e39b7