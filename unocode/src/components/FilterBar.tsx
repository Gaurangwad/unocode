import { Search, SlidersHorizontal, X } from "lucide-react";
import type { AreaFilter, Domain, Eligibility, Level } from "@/data/types";
import { DOMAINS } from "@/data/taxonomy";

interface Props {
  domain: Domain;
  filter: AreaFilter;
  onChange: (patch: Partial<AreaFilter>) => void;
  onReset: () => void;
  resultCount: number;
}

const LEVELS: { value: Level | ""; label: string }[] = [
  { value: "", label: "Any level" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const ELIGIBILITY: { value: Eligibility | ""; label: string }[] = [
  { value: "", label: "Any eligibility" },
  { value: "open-to-all", label: "Open to all" },
  { value: "students", label: "Students" },
  { value: "professionals", label: "Professionals" },
  { value: "women-only", label: "Women & non-binary" },
  { value: "members", label: "Members" },
  { value: "invite-only", label: "Invite / waitlist" },
];

const AGES = [
  { value: "", label: "Any age" },
  { value: "16", label: "16" },
  { value: "18", label: "18" },
  { value: "21", label: "21" },
  { value: "30", label: "30" },
  { value: "45", label: "45" },
];

/** Per-domain filter rig. Category pills + relevant qualifier selects. */
export function FilterBar({ domain, filter, onChange, onReset, resultCount }: Props) {
  const meta = DOMAINS[domain];
  const showLevel = domain === "tech" || domain === "sports" || domain === "hiring";
  const showAge = domain === "sports" || domain === "hiring";

  return (
    <div className="border-2 border-ink bg-paper-deep">
      {/* search */}
      <div className="flex items-center gap-2 border-b-2 border-ink px-3 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-ink-faint" />
        <input
          value={filter.search ?? ""}
          onChange={(e) => onChange({ search: e.target.value })}
          placeholder={`Search ${meta.label.toLowerCase()} — name, venue, area, organiser…`}
          className="w-full bg-transparent font-serif text-sm text-ink placeholder:text-ink-faint focus:outline-none"
        />
        {filter.search && (
          <button onClick={() => onChange({ search: "" })} aria-label="Clear search">
            <X className="h-4 w-4 text-ink-faint hover:text-accent" />
          </button>
        )}
      </div>

      {/* categories */}
      <div className="flex flex-wrap gap-1.5 border-b-2 border-ink px-3 py-2.5">
        <button
          onClick={() => onChange({ category: "" })}
          className={`chip ${!filter.category ? "chip-active" : ""}`}
        >
          All
        </button>
        {meta.categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => onChange({ category: filter.category === c.slug ? "" : c.slug })}
            className={`chip ${filter.category === c.slug ? "chip-active" : ""}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* qualifier selects */}
      <div className="flex flex-wrap items-center gap-2 px-3 py-2.5">
        <span className="inline-flex items-center gap-1 font-mono text-[0.6rem] uppercase tracking-widest text-ink-faint">
          <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
        </span>

        {showLevel && (
          <select
            value={filter.level ?? ""}
            onChange={(e) => onChange({ level: e.target.value as Level | "" })}
            className="border border-ink/40 bg-paper px-2 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-ink"
          >
            {LEVELS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        )}

        <select
          value={filter.eligibility ?? ""}
          onChange={(e) => onChange({ eligibility: e.target.value as Eligibility | "" })}
          className="border border-ink/40 bg-paper px-2 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-ink"
        >
          {ELIGIBILITY.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {showAge && (
          <select
            value={filter.maxAge ?? ""}
            onChange={(e) =>
              onChange({ maxAge: e.target.value ? Number(e.target.value) : null })
            }
            className="border border-ink/40 bg-paper px-2 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-ink"
            title="Show events I'm eligible for at this age"
          >
            {AGES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.value ? `I am ${o.label}` : o.label}
              </option>
            ))}
          </select>
        )}

        <button
          onClick={() => onChange({ freeOnly: !filter.freeOnly })}
          className={`chip ${filter.freeOnly ? "chip-active" : ""}`}
        >
          Free only
        </button>

        <select
          value={filter.status ?? ""}
          onChange={(e) => onChange({ status: e.target.value as AreaFilter["status"] })}
          className="border border-ink/40 bg-paper px-2 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-ink"
        >
          <option value="">Any time</option>
          <option value="ongoing">Live now</option>
          <option value="upcoming">Upcoming</option>
          <option value="past">Concluded</option>
        </select>

        <span className="ml-auto font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </span>
        <button
          onClick={onReset}
          className="font-mono text-[0.62rem] uppercase tracking-wider text-accent underline-offset-2 hover:underline"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
