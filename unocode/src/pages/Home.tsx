import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Listing } from "@/data/types";
import {
  featuredListings,
  getListings,
  getNews,
  countByDomain,
} from "@/data";
import { DOMAIN_ORDER, DOMAINS } from "@/data/taxonomy";
import { areaName } from "@/data/areas";
import { useCity } from "@/context/CityContext";
import { AreaSelect } from "@/components/AreaSelect";
import { SectionHeading } from "@/components/SectionHeading";
import { ListingGrid } from "@/components/ListingGrid";
import { ListingDialog } from "@/components/ListingDialog";
import { NewsBoard } from "@/components/NewsBoard";

export default function Home() {
  const { effectiveArea } = useCity();
  const [selected, setSelected] = useState<Listing | null>(null);
  const place = areaName(effectiveArea === "all" ? undefined : effectiveArea);

  const featured = featuredListings(3).filter(
    (l) => effectiveArea === "all" || l.area === effectiveArea
  );
  const counts = countByDomain(effectiveArea);
  const news = getNews(effectiveArea);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      {/* dateline + area control */}
      <div className="mb-6 flex flex-col gap-3 border-b-2 border-ink pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="label-kicker">The Front Page</span>
          <h1 className="font-headline text-3xl font-extrabold leading-none text-ink sm:text-4xl">
            What&rsquo;s on in {place}
          </h1>
        </div>
        <AreaSelect />
      </div>

      {/* domain tally */}
      <div className="mb-8 grid grid-cols-2 gap-px border-2 border-ink bg-ink md:grid-cols-4">
        {DOMAIN_ORDER.map((d) => (
          <Link
            key={d}
            to={`/${d}`}
            className="group flex flex-col bg-paper px-4 py-3 transition-colors hover:bg-paper-deep"
          >
            <span className="font-mono text-[0.6rem] uppercase tracking-widest text-ink-faint">
              {DOMAINS[d].section}
            </span>
            <span className="mt-1 flex items-baseline gap-2">
              <span className="font-headline text-3xl font-extrabold text-ink">
                {counts[d]}
              </span>
              <span className="font-mono text-[0.62rem] uppercase tracking-wider text-accent">
                {DOMAINS[d].label}
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </span>
          </Link>
        ))}
      </div>

      {/* featured */}
      {featured.length > 0 && (
        <section className="mb-10">
          <SectionHeading kicker="Editor's picks" title="Above the fold" />
          <ListingGrid listings={featured} onOpen={setSelected} />
        </section>
      )}

      {/* news */}
      <section className="mb-10">
        <SectionHeading
          kicker="The City Desk"
          title="Bengaluru News"
          more={{ to: "/news", label: "Full edition" }}
        />
        <NewsBoard articles={news} compact />
      </section>

      {/* per-domain rails */}
      {DOMAIN_ORDER.map((d) => {
        const items = getListings({
          domain: d,
          area: effectiveArea,
        }).slice(0, 3);
        if (items.length === 0) return null;
        return (
          <section key={d} className="mb-10">
            <SectionHeading
              kicker={DOMAINS[d].section}
              title={DOMAINS[d].label}
              more={{ to: `/${d}`, label: "See all" }}
            />
            <ListingGrid listings={items} onOpen={setSelected} />
          </section>
        );
      })}

      <ListingDialog listing={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
