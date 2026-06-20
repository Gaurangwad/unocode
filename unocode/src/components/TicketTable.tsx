import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { Ticket } from "@/data/types";
import { platform } from "@/data/sources";

/**
 * Ticket-price comparison across verified platforms. The cheapest live price
 * is flagged "Best price". Every row links straight to the platform.
 */
export function TicketTable({ tickets }: { tickets?: Ticket[] }) {
  if (!tickets || tickets.length === 0) return null;

  const live = tickets.filter((t) => !t.soldOut && t.amount !== null);
  const best =
    live.length > 0 ? Math.min(...live.map((t) => t.amount as number)) : null;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-faint">
          Tickets across platforms
        </h4>
        <span className="inline-flex items-center gap-1 font-mono text-[0.6rem] uppercase tracking-wider text-sky">
          <BadgeCheck className="h-3.5 w-3.5" /> Verified only
        </span>
      </div>
      <ul className="divide-y divide-rule border-2 border-ink">
        {tickets.map((t, i) => {
          const p = platform(t.platform);
          const isBest =
            best !== null && t.amount === best && !t.soldOut;
          return (
            <li key={`${t.platform}-${i}`}>
              <a
                href={t.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-paper-deep"
              >
                <span
                  className="h-6 w-1.5 shrink-0"
                  style={{ background: p.color }}
                  aria-hidden
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center gap-1.5 font-slab text-sm font-semibold text-ink">
                    {p.name}
                    {p.verified && (
                      <BadgeCheck className="h-3.5 w-3.5 text-sky" aria-label="Verified platform" />
                    )}
                  </span>
                </span>
                {isBest && (
                  <span className="chip chip-active !border-accent !bg-accent">
                    Best price
                  </span>
                )}
                <span
                  className={`font-mono text-sm tabular-nums ${
                    t.soldOut ? "text-ink-faint line-through" : "text-ink"
                  }`}
                >
                  {t.soldOut ? "Sold out" : t.price}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-1.5 font-mono text-[0.58rem] uppercase tracking-wider text-ink-faint">
        Prices indicative · confirm on the platform before paying
      </p>
    </div>
  );
}
