import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Colophon } from "./icons";
import { DOMAIN_ORDER, DOMAINS } from "@/data/taxonomy";
import { SYNC } from "@/data/sources";
import { ago } from "@/lib/format";

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <Colophon className="h-7 w-7 text-ink" />
              <span className="font-masthead text-2xl font-black text-ink">UNOCODE</span>
            </div>
            <p className="mt-2 max-w-xs font-serif text-sm text-ink-soft">
              One city desk for everything happening in Bengaluru — aggregated
              from trusted sources, refreshed automatically.
            </p>
          </div>

          {DOMAIN_ORDER.map((d) => (
            <div key={d}>
              <h4 className="label-kicker mb-2">{DOMAINS[d].label}</h4>
              <ul className="space-y-1">
                {DOMAINS[d].categories.slice(0, 5).map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/${d}?category=${c.slug}`}
                      className="font-serif text-sm text-ink-soft hover:text-accent"
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-rule pt-4 font-mono text-[0.6rem] uppercase tracking-wider text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© {format(new Date(), "yyyy")} UNOCODE · Bengaluru Edition</span>
          <span>Auto-synced · last refresh {ago(SYNC.lastSynced)}</span>
        </div>
        <p className="mt-2 font-serif text-[0.7rem] italic text-ink-faint">
          Listings shown are curated sample data for demonstration. Always
          confirm dates, prices and eligibility on the organiser&rsquo;s
          official channel before you go.
        </p>
      </div>
    </footer>
  );
}
