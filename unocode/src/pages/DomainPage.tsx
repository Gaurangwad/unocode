import { useEffect, useMemo, useState } from "react";
import { Navigate, useParams, useSearchParams } from "react-router-dom";
import type { AreaFilter, Domain, Listing } from "@/data/types";
import { getListings } from "@/data";
import { DOMAINS } from "@/data/taxonomy";
import { areaName } from "@/data/areas";
import { useCity } from "@/context/CityContext";
import { AreaSelect } from "@/components/AreaSelect";
import { FilterBar } from "@/components/FilterBar";
import { ListingGrid } from "@/components/ListingGrid";
import { ListingDialog } from "@/components/ListingDialog";

const VALID: Domain[] = ["tech", "sports", "clubs", "hiring"];

const emptyFilter: AreaFilter = {
  category: "",
  level: "",
  eligibility: "",
  maxAge: null,
  freeOnly: false,
  status: "",
  search: "",
};

export default function DomainPage() {
  const { domain } = useParams<{ domain: string }>();
  const [params] = useSearchParams();
  const { effectiveArea } = useCity();
  const [filter, setFilter] = useState<AreaFilter>(emptyFilter);
  const [selected, setSelected] = useState<Listing | null>(null);

  // deep-link: /tech?category=hackathon
  useEffect(() => {
    const cat = params.get("category") ?? "";
    setFilter((f) => ({ ...f, category: cat }));
  }, [params, domain]);

  const isValid = VALID.includes(domain as Domain);

  const results = useMemo(() => {
    if (!isValid) return [];
    return getListings({
      ...filter,
      domain: domain as Domain,
      area: effectiveArea,
    });
  }, [filter, domain, effectiveArea, isValid]);

  if (!isValid) return <Navigate to="/" replace />;

  const meta = DOMAINS[domain as Domain];
  const patch = (p: Partial<AreaFilter>) => setFilter((f) => ({ ...f, ...p }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-5 flex flex-col gap-3 border-b-2 border-ink pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="label-kicker">{meta.section}</span>
          <h1 className="font-headline text-3xl font-extrabold leading-none text-ink sm:text-4xl">
            {meta.label} in {areaName(effectiveArea === "all" ? undefined : effectiveArea)}
          </h1>
          <p className="mt-1 font-serif text-sm italic text-ink-soft">{meta.tagline}</p>
        </div>
        <AreaSelect />
      </div>

      <div className="mb-6">
        <FilterBar
          domain={domain as Domain}
          filter={filter}
          onChange={patch}
          onReset={() => setFilter(emptyFilter)}
          resultCount={results.length}
        />
      </div>

      <ListingGrid listings={results} onOpen={setSelected} />

      <ListingDialog listing={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
