import type { Listing } from "@/data/types";

const ELIGIBILITY_LABEL: Record<string, string> = {
  "open-to-all": "Open to all",
  students: "Students",
  professionals: "Professionals",
  "women-only": "Women & non-binary",
  "invite-only": "Invite / waitlist",
  members: "Members",
};

const LEVEL_LABEL: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  all: "All levels",
};

function ageLabel(l: Listing): string | null {
  if (l.ageMin && l.ageMax) return `Age ${l.ageMin}–${l.ageMax}`;
  if (l.ageMin) return `Age ${l.ageMin}+`;
  if (l.ageMax) return `Up to ${l.ageMax}`;
  return null;
}

/** Compact row of qualifier chips: level · eligibility · age · price. */
export function Qualifiers({ listing }: { listing: Listing }) {
  const age = ageLabel(listing);
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {listing.level && (
        <span className="chip">{LEVEL_LABEL[listing.level] ?? listing.level}</span>
      )}
      {listing.eligibility && (
        <span className="chip">
          {ELIGIBILITY_LABEL[listing.eligibility] ?? listing.eligibility}
        </span>
      )}
      {age && <span className="chip">{age}</span>}
      {listing.priceLabel && (
        <span
          className={`chip ${listing.isFree ? "!border-sky !text-sky" : "!border-accent !text-accent"}`}
        >
          {listing.priceLabel}
        </span>
      )}
    </div>
  );
}
