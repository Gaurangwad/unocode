import type { Domain } from "./types";

export interface CategoryMeta {
  slug: string;
  label: string;
  blurb: string;
}

export interface DomainMeta {
  id: Domain;
  label: string;
  /** the masthead section name, print-style */
  section: string;
  tagline: string;
  categories: CategoryMeta[];
}

export const DOMAINS: Record<Domain, DomainMeta> = {
  tech: {
    id: "tech",
    label: "Tech",
    section: "Technology Desk",
    tagline: "Hackathons, summits, pitch nights & the developer underground.",
    categories: [
      { slug: "hackathon", label: "Hackathons", blurb: "Build weekends — open & invite, every level." },
      { slug: "seminar", label: "Tech Seminars", blurb: "Talks, workshops & deep-dives." },
      { slug: "summit", label: "Tech Summits", blurb: "Large-scale conferences." },
      { slug: "pitch-night", label: "Pitch Nights", blurb: "Founders, demos & investor rooms." },
      { slug: "open-house", label: "Developer Open-House", blurb: "Dev-only studio & office open days." },
      { slug: "meetup", label: "Tech Meetups", blurb: "Community user-groups & language circles." },
    ],
  },
  sports: {
    id: "sports",
    label: "Sports",
    section: "Sports Desk",
    tagline: "Run clubs, leagues, fixtures, courts, turfs & marathons.",
    categories: [
      { slug: "run-club", label: "Run Clubs", blurb: "Active clubs — join & upcoming runs." },
      { slug: "football-league", label: "Football Leagues", blurb: "5-a-side & city leagues." },
      { slug: "cricket", label: "Cricket Fixtures", blurb: "IPL, international & domestic." },
      { slug: "locator", label: "Courts · Pools · Turfs", blurb: "Find & book near you." },
      { slug: "tournament", label: "Open Tournaments", blurb: "Open-to-all, with age & eligibility." },
      { slug: "marathon", label: "Marathons", blurb: "Upcoming & ongoing road races." },
      { slug: "major-event", label: "Major Sports Events", blurb: "ISL, internationals & marquee games." },
    ],
  },
  clubs: {
    id: "clubs",
    label: "Clubs",
    section: "Society & Clubs",
    tagline: "Find your people — join links and the next gathering.",
    categories: [
      { slug: "breakfast", label: "Breakfast Clubs", blurb: "Morning meet-and-eat circles." },
      { slug: "reading", label: "Reading Clubs", blurb: "Book circles & silent reading." },
      { slug: "pet", label: "Pet Clubs", blurb: "Dog walks & pet-parent meets." },
      { slug: "bikers", label: "Bikers Clubs", blurb: "Breakfast rides & weekend rolls." },
      { slug: "wine", label: "Wine Tasting", blurb: "Tastings & sommelier evenings." },
      { slug: "trek", label: "Trekkers & Hikers", blurb: "Weekend trails out of the city." },
      { slug: "debate", label: "Debate Clubs", blurb: "Parliamentary & public speaking." },
      { slug: "boardgame", label: "Board-game Clubs", blurb: "Catan to Codenames nights." },
    ],
  },
  hiring: {
    id: "hiring",
    label: "Hiring",
    section: "Work & Hiring",
    tagline: "Genuine, big-scale drives — fairs, walk-ins & contests.",
    categories: [
      { slug: "hiring-event", label: "Hiring Events", blurb: "Company-hosted recruitment drives." },
      { slug: "job-fair", label: "Job Fairs", blurb: "Multi-company career expos." },
      { slug: "hiring-contest", label: "Hiring Competitions", blurb: "Code & case contests that hire." },
      { slug: "walk-in", label: "Walk-ins", blurb: "Same-day interviews, no appointment." },
    ],
  },
};

export const DOMAIN_ORDER: Domain[] = ["tech", "sports", "clubs", "hiring"];

export function categoryLabel(domain: Domain, slug: string): string {
  return DOMAINS[domain].categories.find((c) => c.slug === slug)?.label ?? slug;
}
