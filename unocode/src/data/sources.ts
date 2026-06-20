/**
 * Registry of trusted sources (where a listing was aggregated from) and
 * verified ticketing/booking platforms (where you actually pay).
 *
 * "Auto-update" lives here conceptually: each source declares a `cadence`.
 * A backend worker would re-fetch on that cadence and stamp `lastSynced`.
 * The UI reads `SYNC` to show "Updated ·  ago" badges. Swapping the seed
 * adapter for live adapters means only this file + ./seed change.
 */

export interface Source {
  id: string;
  name: string;
  url: string;
  /** how often a live adapter would refresh this source */
  cadence: "realtime" | "hourly" | "daily" | "weekly";
  kind: "official" | "aggregator" | "press" | "civic";
}

export const SOURCES: Record<string, Source> = {
  devfolio: { id: "devfolio", name: "Devfolio", url: "https://devfolio.co", cadence: "hourly", kind: "aggregator" },
  unstop: { id: "unstop", name: "Unstop", url: "https://unstop.com", cadence: "hourly", kind: "aggregator" },
  meetup: { id: "meetup", name: "Meetup", url: "https://meetup.com", cadence: "hourly", kind: "aggregator" },
  luma: { id: "luma", name: "Luma", url: "https://lu.ma", cadence: "hourly", kind: "aggregator" },
  townscript: { id: "townscript", name: "Townscript", url: "https://townscript.com", cadence: "daily", kind: "aggregator" },
  allevents: { id: "allevents", name: "AllEvents", url: "https://allevents.in", cadence: "daily", kind: "aggregator" },
  district: { id: "district", name: "District by Zomato", url: "https://district.in", cadence: "hourly", kind: "official" },
  bms: { id: "bms", name: "BookMyShow", url: "https://bookmyshow.com", cadence: "hourly", kind: "official" },
  official: { id: "official", name: "Organiser site", url: "#", cadence: "daily", kind: "official" },
  bbmp: { id: "bbmp", name: "BBMP / Civic", url: "https://bbmp.gov.in", cadence: "weekly", kind: "civic" },
  "th-bng": { id: "th-bng", name: "The Hindu — Bengaluru", url: "https://thehindu.com/news/cities/bangalore", cadence: "hourly", kind: "press" },
  "toi-bng": { id: "toi-bng", name: "Times of India — Bengaluru", url: "https://timesofindia.indiatimes.com/city/bangalore", cadence: "hourly", kind: "press" },
  "dh-bng": { id: "dh-bng", name: "Deccan Herald", url: "https://deccanherald.com", cadence: "hourly", kind: "press" },
  yourstory: { id: "yourstory", name: "YourStory", url: "https://yourstory.com", cadence: "daily", kind: "press" },
};

export function sourceName(id: string): string {
  return SOURCES[id]?.name ?? "Verified source";
}

export interface Platform {
  id: string;
  name: string;
  short: string;
  color: string; // brand-ish accent for the price table swatch
  verified: boolean;
}

/** Verified, genuine ticketing/booking platforms for price comparison. */
export const PLATFORMS: Record<string, Platform> = {
  bms: { id: "bms", name: "BookMyShow", short: "BMS", color: "#c4242b", verified: true },
  district: { id: "district", name: "District by Zomato", short: "District", color: "#e23744", verified: true },
  insider: { id: "insider", name: "Paytm Insider", short: "Insider", color: "#093488", verified: true },
  townscript: { id: "townscript", name: "Townscript", short: "Townscript", color: "#2d9cdb", verified: true },
  devfolio: { id: "devfolio", name: "Devfolio", short: "Devfolio", color: "#3770ff", verified: true },
  unstop: { id: "unstop", name: "Unstop", short: "Unstop", color: "#16519e", verified: true },
  luma: { id: "luma", name: "Luma", short: "Luma", color: "#000000", verified: true },
  allevents: { id: "allevents", name: "AllEvents", short: "AllEvents", color: "#ff5a5f", verified: true },
  meetup: { id: "meetup", name: "Meetup", short: "Meetup", color: "#ed1c40", verified: true },
  official: { id: "official", name: "Official site", short: "Official", color: "#181410", verified: true },
};

export function platform(id: string): Platform {
  return PLATFORMS[id] ?? PLATFORMS.official;
}

/** Stand-in for a backend sync clock. A worker would update this per source. */
export const SYNC = {
  lastSynced: new Date().toISOString(),
  note: "Listings are aggregated from trusted sources and refresh automatically.",
};
