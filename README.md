# Mr. Biggs Bar & Grill

A full-featured restaurant website for Mr. Biggs Bar & Grill, a Hell's Kitchen institution at 596 10th Ave, NYC. Built with a neon-noir aesthetic, this project demonstrates a production-ready Next.js application with dynamic filtering, an interactive events calendar, and multi-platform ordering integration.

Live address: **596 10th Ave, New York, NY 10036** | (212) 246-2030

---

## Features

**Menu with Category Filtering**
- 50+ menu items across 8 categories (Starters, Burgers, Wings, Mains, Fries, Pizza, Wraps)
- Real-time client-side filtering with animated transitions
- Highlighted "FAVORITE" items with staggered Framer Motion entry animations
- Direct Grubhub order-link on every item card

**Events Calendar**
- Interactive monthly calendar built with `date-fns` — navigate forward and backward
- Recurring events auto-rendered on correct dates (e.g. Drag Race Viewing Parties every Friday)
- Featured event hero section + recurring event grid
- Today highlighted with neon-cyan accent

**Order Page**
- Multi-platform ordering: Grubhub, Seamless, or phone
- Popular items quick-add grid
- Late-night messaging for post-midnight delivery (open until 1:45 AM)

**Site-wide**
- Fixed navbar with animated mobile drawer (Framer Motion `AnimatePresence`)
- SEO-ready metadata + OpenGraph tags in `layout.tsx`
- `robots.ts` and `sitemap.ts` for crawlability
- Fully responsive — mobile-first Tailwind layout

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 with custom neon design tokens |
| Animation | Framer Motion v11 |
| Icons | Lucide React |
| Date Logic | date-fns v3 |
| Font | Bebas Neue (headings) via Google Fonts |
| Deployment | Vercel |

---

## Design System

The site uses a hand-crafted dark neon palette — no generic gradients or cookie-cutter layouts.

| Token | Hex | Usage |
|---|---|---|
| `neon-pink` | `#FF10F0` | Primary CTA, headings, active states |
| `neon-purple` | `#9333FF` | Secondary accent, hover states |
| `neon-cyan` | `#00FFFF` | Prices, links, calendar today |
| `neon-green` | `#39FF14` | Supplemental highlight |
| `dark-surface` | `#0A0A0A` | Card backgrounds |
| `dark-bg` | `#000000` | Page background |

Custom `text-neon-glow` utility produces a CSS `text-shadow` bloom effect for the main brand mark.

---

## Project Structure

```
mrbiggs/
├── app/
│   ├── layout.tsx          # Root layout — metadata, navbar, footer
│   ├── page.tsx            # Home page (Hero, Specials, Events preview, Menu highlights)
│   ├── menu/               # Full menu with filtering
│   ├── events/             # Monthly calendar + recurring events grid
│   ├── about/              # Story, values, location & embedded map
│   ├── order/              # Multi-platform order hub
│   ├── globals.css         # Tailwind directives + neon glow utilities
│   ├── robots.ts           # Crawl rules
│   └── sitemap.ts          # Dynamic sitemap
├── components/
│   ├── Navbar.tsx          # Fixed nav with mobile drawer
│   ├── Footer.tsx          # Location, hours, quick links
│   ├── Hero.tsx            # Full-viewport hero with animated headline
│   ├── TodaysSpecials.tsx  # Daily specials callout
│   ├── UpcomingEvents.tsx  # Next Drag Race date countdown
│   ├── MenuHighlights.tsx  # Homepage menu teaser
│   ├── WhyMrBiggs.tsx      # Value propositions
│   ├── SocialProof.tsx     # Reviews / social signals
│   ├── MenuPage.tsx        # Full filtered menu
│   ├── EventsPage.tsx      # Calendar + events grid
│   ├── OrderPage.tsx       # Ordering options hub
│   └── AboutPage.tsx       # About, story, map
├── public/                 # Static assets
├── tailwind.config.ts      # Custom color tokens + font variables
└── next.config.js
```

---

## Getting Started

**Install dependencies**

```bash
npm install
```

**Run development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Build for production**

```bash
npm run build
npm start
```

**Lint**

```bash
npm run lint
```

---

## Deployment

Optimized for Vercel. Connect the GitHub repo in the Vercel dashboard and deploy — no additional configuration required.

---

## Key Pages

| Route | Description |
|---|---|
| `/` | Landing page — hero, daily specials, upcoming events, menu highlights |
| `/menu` | Full menu with live category filtering |
| `/events` | Interactive monthly calendar + recurring events |
| `/about` | Story, values, location, embedded Google Map |
| `/order` | Grubhub / Seamless / phone ordering hub |
