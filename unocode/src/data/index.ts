import type { AreaFilter, Domain, Listing, NewsArticle, Status } from "./types";
import { areaName } from "./areas";
import { techListings } from "./seed/tech";
import { sportsListings } from "./seed/sports";
import { clubsListings } from "./seed/clubs";
import { hiringListings } from "./seed/hiring";
import { newsArticles } from "./seed/news";

export * from "./types";
export * from "./taxonomy";
export * from "./areas";
export * from "./sources";

/**
 * The single read API the UI talks to. Today it returns curated seed data;
 * swap these arrays for live-adapter output (scrapers / official APIs) and
 * nothing downstream changes.
 */
const RAW: Listing[] = [
  ...techListings,
  ...sportsListings,
  ...clubsListings,
  ...hiringListings,
];

/** Recompute upcoming/ongoing/past relative to "now" so seed dates age well. */
function computeStatus(l: Listing, now: number): Status {
  const start = l.start ? new Date(l.start).getTime() : null;
  const end = l.end ? new Date(l.end).getTime() : null;
  if (start && end) {
    if (now > end) return "past";
    if (now >= start && now <= end) return "ongoing";
    return "upcoming";
  }
  if (start) {
    // single-day: treat the whole day as the window
    const dayEnd = start + 12 * 60 * 60 * 1000;
    if (now > dayEnd) return "past";
    if (now >= start) return "ongoing";
    return "upcoming";
  }
  // clubs / venues with no fixed date stay active
  return l.status ?? "upcoming";
}

export function allListings(now = Date.now()): Listing[] {
  return RAW.map((l) => ({ ...l, status: computeStatus(l, now) }));
}

const norm = (s: string) => s.toLowerCase().trim();

export function filterListings(
  listings: Listing[],
  f: AreaFilter
): Listing[] {
  return listings.filter((l) => {
    if (f.domain && l.domain !== f.domain) return false;
    if (f.category && l.category !== f.category) return false;
    if (f.area && f.area !== "all" && l.area !== f.area) return false;
    if (f.level && l.level && l.level !== "all" && l.level !== f.level)
      return false;
    if (f.eligibility && l.eligibility !== f.eligibility) return false;
    if (f.status && l.status !== f.status) return false;
    if (f.freeOnly && !l.isFree) return false;
    if (typeof f.maxAge === "number") {
      // keep listings whose minimum age requirement allows this age
      if (l.ageMin && l.ageMin > f.maxAge) return false;
    }
    if (f.search) {
      const q = norm(f.search);
      const hay = norm(
        [
          l.title,
          l.summary,
          l.venue,
          l.address,
          l.organiser,
          areaName(l.area),
          (l.tags ?? []).join(" "),
        ]
          .filter(Boolean)
          .join(" ")
      );
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/** Sort: ongoing first, then nearest upcoming, then clubs/venues, then past. */
export function sortListings(listings: Listing[]): Listing[] {
  const rank: Record<Status, number> = { ongoing: 0, upcoming: 1, past: 3 };
  return [...listings].sort((a, b) => {
    const ra = rank[a.status];
    const rb = rank[b.status];
    if (ra !== rb) return ra - rb;
    const ta = a.start ? new Date(a.start).getTime() : Infinity;
    const tb = b.start ? new Date(b.start).getTime() : Infinity;
    if (ta !== tb) return ta - tb;
    return a.title.localeCompare(b.title);
  });
}

export function getListings(f: AreaFilter = {}): Listing[] {
  return sortListings(filterListings(allListings(), f));
}

export function listingById(id: string): Listing | undefined {
  return allListings().find((l) => l.id === id);
}

export function featuredListings(limit = 6): Listing[] {
  return sortListings(allListings().filter((l) => l.featured)).slice(0, limit);
}

export function countByDomain(area?: string): Record<Domain, number> {
  const base = allListings();
  const scoped =
    area && area !== "all" ? base.filter((l) => l.area === area) : base;
  return scoped.reduce(
    (acc, l) => {
      acc[l.domain] += 1;
      return acc;
    },
    { tech: 0, sports: 0, clubs: 0, hiring: 0 } as Record<Domain, number>
  );
}

// ── News ──
export function getNews(area?: string): NewsArticle[] {
  const sorted = [...newsArticles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  if (!area || area === "all") return sorted;
  return sorted.filter((n) => !n.area || n.area === area);
}

/** Areas that actually have at least one listing — for smarter area pickers. */
export function activeAreas(): Set<string> {
  return new Set(allListings().map((l) => l.area));
}
