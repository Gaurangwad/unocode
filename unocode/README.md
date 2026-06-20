# UNOCODE — The Bengaluru Almanac

One city desk for everything happening in Bengaluru, styled as a vintage
broadsheet newspaper. Four domains, a city news section, location-aware
discovery, and ticket-price comparison across verified platforms.

```
Tech · Sports · Clubs · Hiring  +  Bengaluru News
```

## What's inside

**Four domains**, each with sub-categories and relevant filters:

- **Tech** — Hackathons (level + eligibility filters), Tech Seminars, Tech
  Summits, Pitch Nights, Developer Open-Houses (dev-only), Tech Meetups.
- **Sports** — Run Clubs (join + upcoming runs), Football Leagues, Cricket
  fixtures (IPL / International / Domestic), **Locators** (badminton courts,
  swimming pools, turfs — by area), Open Tournaments (age + eligibility),
  Marathons (upcoming + ongoing), Major Sports Events (ISL, internationals).
- **Clubs** — Breakfast, Reading, Pet, Bikers, Wine Tasting, Trekkers/Hikers,
  Debate, Board-game. Each with a join link and the next activity.
- **Hiring** — Hiring Events, Job Fairs, Hiring Competitions, Walk-ins.

**Plus the features a city-wide aggregator needs:**

- **Newspaper news desk** — Bengaluru politics + the four domains only.
  Broadsheet layout: lead story, secondaries in print columns, an "In Brief"
  rail, and a scrolling "City Wire" headline ticker.
- **Ticket-price comparison** — click any event card → a modal lists prices
  across *verified* platforms (BookMyShow, District, Paytm Insider,
  Townscript, Devfolio, Unstop, Luma, Meetup, AllEvents) with a "Best price"
  flag and direct links.
- **Social fallback** — if an official link is missing, the listing surfaces
  Instagram / Facebook / X. Brand glyphs are inline SVG — **no emoji** anywhere.
- **City vs Area view** — a persisted, always-optional toggle. "All Bengaluru"
  or pick an area (24 localities, grouped by zone). Filtering, search and the
  news desk all respect it.
- **Filters & search** — per-domain category pills, level, eligibility, age
  ("I am 18 →" shows what you're eligible for), free-only, time status, and a
  full-text search that includes venue and area names.

## Stack

Vite · React 18 · TypeScript (strict) · Tailwind CSS · React Router ·
lucide-react. No backend required to run the frontend.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # serve the production build locally
```

A live **Bengaluru weather + temperature** chip sits top-left of the
masthead. It reads the free, key-less [Open-Meteo](https://open-meteo.com)
current-weather endpoint client-side (no API key, CORS-enabled) and falls
back silently if offline.

## Deploy to Vercel

This is a static Vite SPA — zero config needed beyond the included
`vercel.json` (which sets the Vite framework preset, `dist` output, and an
SPA rewrite so deep links like `/tech` and `/news` resolve to `index.html`).

**Option A — dashboard:** push this repo to GitHub, then in Vercel choose
*Add New → Project → Import* the repo. Vercel auto-detects Vite. Deploy.

**Option B — CLI:**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

No environment variables are required.

## Architecture — the swappable data layer

Everything the UI renders is a single `Listing` shape (plus `NewsArticle`).
The UI only ever talks to the read API in [`src/data/index.ts`]
(`getListings`, `getNews`, `featuredListings`, …). Today those functions
return **curated Bengaluru sample data** from `src/data/seed/*`.

```
src/data/
  types.ts        # the contract: Listing, NewsArticle, Ticket, Social, filters
  taxonomy.ts     # domains + sub-categories
  areas.ts        # Bengaluru localities by zone
  sources.ts      # trusted-source registry + verified ticket platforms + sync clock
  seed/           # ← curated sample data (swap this for live adapters)
  index.ts        # the only read API the UI uses
```

### Plugging in real, auto-updating data later

The model is designed so live data drops in **without touching any UI code**:

1. Write an adapter per source (a scraper worker, an official API client —
   Meetup, Ticketmaster/District, or news RSS from The Hindu / TOI / Deccan
   Herald Bengaluru desks) that emits the same `Listing` / `NewsArticle` shape.
2. Have a scheduled job refresh on each source's declared `cadence`
   (`sources.ts`) and stamp `updatedAt` / `SYNC.lastSynced`.
3. Replace the seed arrays in `src/data/index.ts` with the adapter output (or
   fetch from your own API). The cards, filters, ticket modal and news desk
   keep working unchanged.

> **Note on scraping:** many ticketing/listing sites block scrapers and
> restrict reuse in their ToS. For production, prefer official APIs and
> partner/affiliate feeds, and treat scraping as a fallback only where the
> source's terms allow it.

## Disclaimer

The listings and news shipped here are **sample data for demonstration**.
Always confirm dates, prices and eligibility on the organiser's official
channel before attending or paying.
