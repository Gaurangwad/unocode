import type { Social } from "@/data/types";
import { SocialGlyph } from "./icons";

const LABEL: Record<Social["network"], string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  x: "X",
};

/**
 * Social fallback row. Shown when an official link is missing, or alongside
 * one, so there is always a way to reach an organiser. Logos only, no emoji.
 */
export function SocialLinks({
  socials,
  bare = false,
}: {
  socials?: Social[];
  bare?: boolean;
}) {
  if (!socials || socials.length === 0) return null;
  return (
    <div className="flex items-center gap-1.5">
      {!bare && (
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-ink-faint">
          Follow
        </span>
      )}
      {socials.map((s) => (
        <a
          key={s.network}
          href={s.url}
          target="_blank"
          rel="noreferrer"
          aria-label={LABEL[s.network]}
          title={LABEL[s.network]}
          className="grid h-7 w-7 place-items-center border border-ink/40 text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper"
        >
          <SocialGlyph network={s.network} className="h-3.5 w-3.5" />
        </a>
      ))}
    </div>
  );
}
