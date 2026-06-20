/**
 * UNOCODE data model.
 *
 * Everything the UI renders is a `Listing`. A single discriminated-ish shape
 * (with `format` telling cards how to render) keeps the filtering engine and
 * the card components generic, while still letting hackathons, run clubs,
 * turfs and walk-ins each carry their own relevant fields.
 *
 * This file is the contract. Today the data comes from `./seed/*` (curated
 * Bengaluru sample data). Tomorrow a real adapter — a scraper worker, an
 * official API (Meetup, Ticketmaster, RSS news), a partner feed — can emit
 * the exact same shape and the UI never changes. See `./sources.ts`.
 */

export type Domain = "tech" | "sports" | "clubs" | "hiring";

export type Format = "event" | "club" | "venue" | "fixture";

export type Status = "upcoming" | "ongoing" | "past";

export type Level = "beginner" | "intermediate" | "advanced" | "all";

export type Eligibility =
  | "open-to-all"
  | "students"
  | "professionals"
  | "women-only"
  | "invite-only"
  | "members";

/** A booking/ticket option on a verified, genuine platform. */
export interface Ticket {
  platform: string; // key into PLATFORMS
  price: string; // human label, e.g. "Free", "₹499", "₹1,200 onwards"
  amount: number | null; // numeric for sorting; null = free/NA
  url: string;
  verified: boolean;
  soldOut?: boolean;
}

export type SocialNetwork = "instagram" | "facebook" | "x";

export interface Social {
  network: SocialNetwork;
  url: string;
}

export interface NextActivity {
  title: string;
  date: string; // ISO
  venue: string;
}

export interface Listing {
  id: string;
  domain: Domain;
  format: Format;
  /** sub-category slug, e.g. "hackathon", "run-club", "turf", "walk-in" */
  category: string;
  title: string;
  organiser?: string;
  summary: string;

  // Location
  area: string; // key into AREAS
  venue?: string;
  address?: string;

  // Timing
  start?: string; // ISO
  end?: string; // ISO
  cadence?: string; // e.g. "Every Saturday · 6:00 AM" for recurring clubs
  status: Status;

  // Qualifiers (drive filters)
  level?: Level;
  eligibility?: Eligibility;
  ageMin?: number;
  ageMax?: number;

  // Pricing
  isFree?: boolean;
  priceLabel?: string; // "Free", "₹499 onwards"

  // venue (locator) specifics
  amenities?: string[];
  rating?: number;

  // club specifics
  members?: string;
  nextActivity?: NextActivity;

  // Links — official first, social as fallback
  joinUrl?: string;
  joinLabel?: string; // "Register", "Join", "Book a court", "Apply", "RSVP"
  tickets?: Ticket[];
  socials?: Social[];

  // Meta
  tags?: string[];
  sourceId: string; // key into SOURCES — "scraped from trusted sources"
  updatedAt: string; // ISO
  featured?: boolean;
}

export interface NewsArticle {
  id: string;
  headline: string;
  dek?: string; // sub-headline / standfirst
  body: string;
  category: "politics" | "tech" | "sports" | "clubs" | "hiring";
  area?: string;
  byline?: string;
  publication: string;
  sourceUrl: string;
  publishedAt: string; // ISO
  placement: "lead" | "secondary" | "brief";
}

export interface AreaFilter {
  domain?: Domain;
  category?: string;
  area?: string; // "" / "all" = whole city
  level?: Level | "";
  eligibility?: Eligibility | "";
  maxAge?: number | null;
  freeOnly?: boolean;
  status?: Status | "";
  search?: string;
}
