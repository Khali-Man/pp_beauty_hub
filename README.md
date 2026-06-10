# PP Beauty Hub — React Website

**Polish & Pamper Beauty Hub** — Lagos' premium beauty destination.

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router DOM 6**
- Custom scroll-reveal animations (no heavy animation library needed)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the site.

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## Project Structure

```
src/
├── assets/          # All 10 brand images (optimized JPGs)
├── components/      # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Ticker.jsx
│   ├── ServiceCard.jsx
│   ├── StatsSection.jsx
│   ├── TransformationSection.jsx
│   ├── TestimonialsSection.jsx
│   ├── TikTokSection.jsx
│   ├── BookingCTA.jsx
│   └── Reveal.jsx   # Scroll-reveal wrapper
├── pages/
│   ├── Home.jsx
│   ├── Services.jsx
│   ├── About.jsx
│   ├── Gallery.jsx
│   └── Contact.jsx
├── data/
│   └── brand.js     # All brand content, services, testimonials
├── hooks/
│   └── useInView.js # Custom intersection observer hook
├── App.jsx          # Routing
├── main.jsx
└── index.css        # Tailwind + custom styles
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, services, stats, transformations, testimonials, TikTok, CTA |
| Services | `/services` | Full services grid + details list |
| About | `/about` | Brand story, values, community |
| Gallery | `/gallery` | Filterable image gallery |
| Contact | `/contact` | WhatsApp booking form |

## Brand Colors

| Name | Hex |
|------|-----|
| Gold | `#c49b78` |
| Gold Dark | `#a07855` |
| Cream | `#f5ede4` |
| Charcoal | `#080604` |
| Deep | `#050302` |

## Contact / Booking

All booking CTAs link to WhatsApp: **09033070470**

Social:
- TikTok: [@pp_beautyhub](https://www.tiktok.com/@pp_beautyhub)
- Instagram: [@pp_beautyhub](https://www.instagram.com/pp_beautyhub)
