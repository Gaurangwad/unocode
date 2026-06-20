import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/data/types";
import { areaName } from "@/data/areas";
import { ago } from "@/lib/format";

const CAT_LABEL: Record<NewsArticle["category"], string> = {
  politics: "City Politics",
  tech: "Technology",
  sports: "Sport",
  clubs: "Society",
  hiring: "Work & Hiring",
};

function Byline({ a }: { a: NewsArticle }) {
  return (
    <p className="font-mono text-[0.58rem] uppercase tracking-wider text-ink-faint">
      {CAT_LABEL[a.category]} · {areaName(a.area)} · {a.publication} · {ago(a.publishedAt)}
    </p>
  );
}

function ReadLink({ a }: { a: NewsArticle }) {
  return (
    <a
      href={a.sourceUrl}
      target="_blank"
      rel="noreferrer"
      className="mt-2 inline-flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-wider text-accent hover:underline"
    >
      Full report <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

/**
 * Broadsheet news layout: a lead column, secondaries, and a briefs rail.
 * Strictly Bengaluru politics + the four domains.
 */
export function NewsBoard({
  articles,
  compact = false,
}: {
  articles: NewsArticle[];
  compact?: boolean;
}) {
  if (articles.length === 0) {
    return (
      <p className="border-2 border-dashed border-rule p-6 text-center font-serif italic text-ink-faint">
        No dispatches for this area yet.
      </p>
    );
  }

  const lead = articles[0];
  const secondary = articles.slice(1, compact ? 3 : 4);
  const briefs = articles.slice(compact ? 3 : 4);

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {/* Lead */}
      <article className="md:col-span-2 md:border-r md:border-rule md:pr-6">
        <Byline a={lead} />
        <h3 className="mt-1 font-headline text-3xl font-extrabold leading-[1.05] text-ink sm:text-4xl">
          {lead.headline}
        </h3>
        {lead.dek && (
          <p className="mt-1.5 font-serif text-base italic text-ink-soft">{lead.dek}</p>
        )}
        <p className="drop-cap mt-3 font-serif text-[0.95rem] leading-relaxed text-ink-soft">
          {lead.body}
        </p>
        <ReadLink a={lead} />

        {/* secondaries under the lead, in print columns */}
        {secondary.length > 0 && (
          <div className="news-columns mt-6 border-t border-rule pt-4 sm:columns-2">
            {secondary.map((a) => (
              <div key={a.id} className="mb-5 break-inside-avoid">
                <Byline a={a} />
                <h4 className="mt-1 font-headline text-xl leading-tight text-ink">
                  {a.headline}
                </h4>
                <p className="mt-1 font-serif text-sm leading-snug text-ink-soft">
                  {a.body.slice(0, 180)}…
                </p>
                <ReadLink a={a} />
              </div>
            ))}
          </div>
        )}
      </article>

      {/* Briefs rail */}
      <aside className="md:col-span-1">
        <h4 className="mb-2 border-b-2 border-ink pb-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
          In Brief
        </h4>
        <div className="divide-y divide-rule">
          {briefs.map((a) => (
            <div key={a.id} className="py-3">
              <Byline a={a} />
              <h5 className="mt-1 font-headline text-base leading-tight text-ink">
                {a.headline}
              </h5>
              {a.dek && (
                <p className="mt-0.5 font-serif text-xs text-ink-soft">{a.dek}</p>
              )}
              <ReadLink a={a} />
            </div>
          ))}
          {briefs.length === 0 && (
            <p className="py-3 font-serif text-sm italic text-ink-faint">
              More dispatches as the desk files them.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
