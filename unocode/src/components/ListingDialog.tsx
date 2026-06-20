import type { ReactNode } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Repeat,
  Star,
  Users,
} from "lucide-react";
import type { Listing } from "@/data/types";
import { areaName } from "@/data/areas";
import { categoryLabel } from "@/data/taxonomy";
import { sourceName } from "@/data/sources";
import { fmtDateTime, fmtDate, ago } from "@/lib/format";
import { Modal } from "./Modal";
import { StatusTag } from "./StatusTag";
import { Qualifiers } from "./Qualifiers";
import { SocialLinks } from "./SocialLinks";
import { TicketTable } from "./TicketTable";

function MetaRow({
  icon: Icon,
  children,
}: {
  icon: typeof MapPin;
  children: ReactNode;
}) {
  return (
    <p className="flex items-start gap-2 font-mono text-xs text-ink-soft">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
      <span>{children}</span>
    </p>
  );
}

export function ListingDialog({
  listing,
  onClose,
}: {
  listing: Listing | null;
  onClose: () => void;
}) {
  return (
    <Modal open={!!listing} onClose={onClose} label={listing?.title}>
      {listing && (
        <div>
          {/* header */}
          <header className="border-b-2 border-ink bg-paper-deep px-5 py-4 pr-12">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="label-kicker">
                {categoryLabel(listing.domain, listing.category)}
              </span>
              <StatusTag status={listing.status} />
            </div>
            <h2 className="font-headline text-2xl leading-tight text-ink sm:text-3xl">
              {listing.title}
            </h2>
            {listing.organiser && (
              <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-ink-faint">
                Presented by {listing.organiser}
              </p>
            )}
          </header>

          <div className="max-h-[70vh] space-y-5 overflow-y-auto px-5 py-5">
            <p className="font-serif text-[0.95rem] leading-relaxed text-ink-soft drop-cap">
              {listing.summary}
            </p>

            {/* meta grid */}
            <div className="grid gap-2 border-y border-rule py-3 sm:grid-cols-2">
              {listing.cadence && (
                <MetaRow icon={Repeat}>{listing.cadence}</MetaRow>
              )}
              {listing.start && (
                <MetaRow icon={CalendarDays}>
                  {fmtDateTime(listing.start)}
                  {listing.end ? ` — ${fmtDate(listing.end)}` : ""}
                </MetaRow>
              )}
              <MetaRow icon={MapPin}>
                {listing.venue ? `${listing.venue}, ` : ""}
                {areaName(listing.area)}
                {listing.address ? ` · ${listing.address}` : ""}
              </MetaRow>
              {listing.members && (
                <MetaRow icon={Users}>{listing.members}</MetaRow>
              )}
              {typeof listing.rating === "number" && (
                <MetaRow icon={Star}>{listing.rating.toFixed(1)} / 5 rating</MetaRow>
              )}
            </div>

            <Qualifiers listing={listing} />

            {/* club next activity */}
            {listing.nextActivity && (
              <div className="border-2 border-ink bg-paper-deep p-3">
                <p className="label-kicker mb-1">Next activity</p>
                <p className="font-headline text-lg leading-tight text-ink">
                  {listing.nextActivity.title}
                </p>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-ink-soft">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  {fmtDateTime(listing.nextActivity.date)} · {listing.nextActivity.venue}
                </p>
              </div>
            )}

            {/* venue amenities */}
            {listing.amenities && listing.amenities.length > 0 && (
              <div>
                <p className="label-kicker mb-1.5">Amenities</p>
                <div className="flex flex-wrap gap-1.5">
                  {listing.amenities.map((a) => (
                    <span key={a} className="chip">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* ticket comparison */}
            <TicketTable tickets={listing.tickets} />

            {/* tags */}
            {listing.tags && listing.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {listing.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[0.62rem] uppercase tracking-wider text-ink-faint"
                  >
                    #{t.replace(/\s+/g, "")}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* footer / actions */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink bg-paper-deep px-5 py-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[0.58rem] uppercase tracking-wider text-ink-faint">
                Aggregated via {sourceName(listing.sourceId)} · updated {ago(listing.updatedAt)}
              </span>
              <SocialLinks socials={listing.socials} />
            </div>
            {listing.joinUrl ? (
              <a
                href={listing.joinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press"
              >
                {listing.joinLabel ?? "Open"} <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="font-mono text-[0.62rem] uppercase tracking-wider text-ink-faint">
                Link via socials →
              </span>
            )}
          </footer>
        </div>
      )}
    </Modal>
  );
}
