import { getNews } from "@/data";
import { useCity } from "@/context/CityContext";

/** Breaking-news ribbon — scrolling Bengaluru headlines, broadsheet-style. */
export function Ticker() {
  const { effectiveArea } = useCity();
  const items = getNews(effectiveArea).slice(0, 8).map((n) => n.headline);
  if (items.length === 0) return null;
  const loop = [...items, ...items];

  return (
    <div className="flex items-stretch overflow-hidden border-y-2 border-ink bg-ink text-paper">
      <span className="z-10 flex shrink-0 items-center bg-accent px-3 font-mono text-[0.62rem] font-bold uppercase tracking-[0.2em]">
        City Wire
      </span>
      <div className="relative flex-1 overflow-hidden">
        <div className="flex w-max animate-ticker gap-8 whitespace-nowrap py-1.5 pl-4">
          {loop.map((h, i) => (
            <span key={i} className="flex items-center gap-8 font-serif text-sm">
              {h}
              <span className="text-accent-soft">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
