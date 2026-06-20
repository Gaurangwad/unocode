import { MapPin } from "lucide-react";
import { AREAS } from "@/data/areas";
import type { Zone } from "@/data/areas";
import { useCity } from "@/context/CityContext";

const ZONES: Zone[] = ["Central", "North", "South", "East", "West"];

/**
 * The city/area control. Whole-Bengaluru vs area-wise is always optional and
 * user-decided (persisted). Choosing an area auto-switches to area view.
 */
export function AreaSelect({ compact = false }: { compact?: boolean }) {
  const { area, setArea, viewMode, setViewMode } = useCity();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="inline-flex border-2 border-ink">
        <button
          onClick={() => setViewMode("city")}
          className={`px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-widest transition-colors ${
            viewMode === "city" ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-paper-deep"
          }`}
        >
          All Bengaluru
        </button>
        <button
          onClick={() => setViewMode("area")}
          className={`border-l-2 border-ink px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-widest transition-colors ${
            viewMode === "area" ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-paper-deep"
          }`}
        >
          By area
        </button>
      </div>

      <label
        className={`inline-flex items-center gap-1.5 border-2 px-2 py-1 transition-opacity ${
          viewMode === "area" ? "border-ink opacity-100" : "border-rule opacity-50"
        }`}
      >
        <MapPin className="h-3.5 w-3.5 text-accent" />
        <select
          value={area}
          disabled={viewMode !== "area"}
          onChange={(e) => {
            setArea(e.target.value);
            if (e.target.value !== "all") setViewMode("area");
          }}
          className="bg-transparent font-mono text-[0.7rem] uppercase tracking-wider text-ink outline-none disabled:cursor-not-allowed"
        >
          <option value="all">Choose area…</option>
          {ZONES.map((z) => (
            <optgroup key={z} label={`${z} Bengaluru`}>
              {AREAS.filter((a) => a.zone === z).map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      {!compact && viewMode === "area" && area !== "all" && (
        <button
          onClick={() => {
            setViewMode("city");
            setArea("all");
          }}
          className="font-mono text-[0.62rem] uppercase tracking-wider text-accent underline-offset-2 hover:underline"
        >
          Reset
        </button>
      )}
    </div>
  );
}
