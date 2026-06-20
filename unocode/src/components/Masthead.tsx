import { Link, NavLink, useLocation } from "react-router-dom";
import { format } from "date-fns";
import { Colophon } from "./icons";
import { AreaSelect } from "./AreaSelect";
import { Weather } from "./Weather";
import { DOMAIN_ORDER, DOMAINS } from "@/data/taxonomy";

const today = format(new Date(), "EEEE, d MMMM yyyy");

const navCls = ({ isActive }: { isActive: boolean }) =>
  `px-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] transition-colors ${
    isActive ? "text-accent underline underline-offset-4" : "text-ink hover:text-accent"
  }`;

export function Masthead() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header className="bg-paper">
      {/* top strip — weather (left), date (centre), price (right) */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-3">
        <Weather />
        <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-faint sm:block">
          {today}
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-faint">
          Bengaluru Edition · Free
        </span>
      </div>

      {/* nameplate */}
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="rule-double" />
        <div className="flex flex-col items-center gap-1 py-4 text-center">
          <Link to="/" className="flex items-center gap-3">
            <Colophon className="h-9 w-9 text-ink" />
            <span className="font-masthead text-5xl font-black leading-none tracking-tight text-ink sm:text-6xl">
              UNOCODE
            </span>
          </Link>
          <p className="font-serif text-sm italic text-ink-soft">
            Bengaluru&rsquo;s almanac of Tech, Sport, Clubs &amp; Work
          </p>
        </div>
        <div className="rule-double" />
      </div>

      {/* nav + area control */}
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 pb-3 md:flex-row md:items-center md:justify-between">
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <NavLink to="/" className={navCls} end>
            Front Page
          </NavLink>
          {DOMAIN_ORDER.map((d) => (
            <NavLink key={d} to={`/${d}`} className={navCls}>
              {DOMAINS[d].label}
            </NavLink>
          ))}
          <NavLink to="/news" className={navCls}>
            City News
          </NavLink>
        </nav>
        <div className={isHome ? "md:hidden" : ""}>
          <AreaSelect compact />
        </div>
      </div>
      <div className="h-px w-full bg-ink" />
    </header>
  );
}
