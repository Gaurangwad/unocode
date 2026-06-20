import { useState } from "react";
import type { NewsArticle } from "@/data/types";
import { getNews } from "@/data";
import { areaName } from "@/data/areas";
import { useCity } from "@/context/CityContext";
import { AreaSelect } from "@/components/AreaSelect";
import { NewsBoard } from "@/components/NewsBoard";

type Cat = NewsArticle["category"] | "all";

const TABS: { value: Cat; label: string }[] = [
  { value: "all", label: "All" },
  { value: "politics", label: "City Politics" },
  { value: "tech", label: "Technology" },
  { value: "sports", label: "Sport" },
  { value: "clubs", label: "Society" },
  { value: "hiring", label: "Work" },
];

export default function NewsPage() {
  const { effectiveArea } = useCity();
  const [cat, setCat] = useState<Cat>("all");

  let articles = getNews(effectiveArea);
  if (cat !== "all") articles = articles.filter((a) => a.category === cat);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      {/* nameplate for the news edition */}
      <div className="border-y-4 border-double border-ink py-3 text-center">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-accent">
          The City Desk
        </p>
        <h1 className="font-masthead text-4xl font-black leading-none text-ink sm:text-5xl">
          Bengaluru Chronicle
        </h1>
        <p className="mt-1 font-serif text-sm italic text-ink-soft">
          City politics and the four domains — {areaName(effectiveArea === "all" ? undefined : effectiveArea)} dispatches only
        </p>
      </div>

      <div className="my-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setCat(t.value)}
              className={`chip ${cat === t.value ? "chip-active" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <AreaSelect compact />
      </div>

      <div className="h-px w-full bg-ink" />
      <div className="pt-6">
        <NewsBoard articles={articles} />
      </div>
    </div>
  );
}
