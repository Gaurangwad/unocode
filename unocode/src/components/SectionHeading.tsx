import { Link } from "react-router-dom";

/** A print-style section header: kicker, rule, headline, optional "more" link. */
export function SectionHeading({
  kicker,
  title,
  more,
}: {
  kicker?: string;
  title: string;
  more?: { to: string; label: string };
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3 border-b-2 border-ink pb-1">
      <div>
        {kicker && <span className="label-kicker">{kicker}</span>}
        <h2 className="font-headline text-2xl font-extrabold leading-none text-ink sm:text-3xl">
          {title}
        </h2>
      </div>
      {more && (
        <Link
          to={more.to}
          className="shrink-0 font-mono text-[0.62rem] uppercase tracking-wider text-accent hover:underline"
        >
          {more.label} →
        </Link>
      )}
    </div>
  );
}
