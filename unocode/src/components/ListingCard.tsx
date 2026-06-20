import { CalendarDays, MapPin, Repeat, Star, Ticket as TicketIcon } from "lucide-react";
import type { Listing } from "@/data/types";
import { areaName } from "@/data/areas";
import { categoryLabel } from "@/data/taxonomy";
import { sourceName } from "@/data/sources";
import { fmtDateTime } from "@/lib/format";
import { StatusTag } from "./StatusTag";
import { Qualifiers } from "./Qualifiers";
import { SocialLinks } from "./SocialLinks";

/** A newspaper clipping. Click anywhere to open the full notice + tickets. */
export function ListingCard({
  listing,
  onOpen,
}: {
  listing: Listing;
  onOpen: (l: Listing) => void;
}) {
  const hasTickets = (listing.tickets?.length ?? 0) > 0;

  return (
    <article
      onClick={() => onOpen(listing)}
      className="clip-card clip-card-hover group flex cursor-pointer flex-col p-4 animate-fade-up"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="label-kicker">{categoryLabel(listing.domain, listing.category)}</span>
        <StatusTag status={listing.status} />
      </div>

      <h3 className="font-headline text-xl leading-tight text-ink group-hover:text-accent">
        {listing.title}
      </h3>
      {listing.organiser && (
        <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-ink-faint">
          {listing.organiser}
        </p>
      )}

      <p className="mt-2 font-serif text-sm leading-snug text-ink-soft line-clamp-3">
        {listing.summary}
      </p>

      {/* meta */}
      <div className="mt-3 space-y-1 font-mono text-[0.68rem] text-ink-soft">
        {listing.cadence ? (
          <p className="flex items-center gap-1.5">
            <Repeat className="h-3.5 w-3.5 text-accent" /> {listing.cadence}
          </p>
        ) : listing.start ? (
          <p className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-accent" />
            {fmtDateTime(listing.start)}
          </p>
        ) : null}
        <p className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-accent" />
          <span className="truncate">
            {listing.venue ? `${listing.venue} · ` : ""}
            {areaName(listing.area)}
          </span>
        </p>
        {typeof listing.rating === "number" && (
          <p className="flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" /> {listing.rating.toFixed(1)} rating
          </p>
        )}
      </div>

      <div className="mt-3">
        <Qualifiers listing={listing} />
      </div>

      {/* footer */}
      <div className="mt-4 flex items-center justify-between border-t border-rule pt-3">
        <span className="font-mono text-[0.58rem] uppercase tracking-wider text-ink-faint">
          via {sourceName(listing.sourceId)}
        </span>
        {hasTickets ? (
          <span className="inline-flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-wider text-accent">
            <TicketIcon className="h-3.5 w-3.5" /> Compare tickets
          </span>
        ) : (
          <SocialLinks socials={listing.socials} bare />
        )}
      </div>
    </article>
  );
}
