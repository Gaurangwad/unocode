import type { Status } from "@/data/types";

const MAP: Record<Status, { label: string; cls: string }> = {
  ongoing: { label: "Live now", cls: "bg-accent text-paper border-accent" },
  upcoming: { label: "Upcoming", cls: "bg-paper text-ink border-ink" },
  past: { label: "Concluded", cls: "bg-paper-deep text-ink-faint border-rule" },
};

export function StatusTag({ status }: { status: Status }) {
  const s = MAP[status];
  return (
    <span
      className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-widest ${s.cls}`}
    >
      {status === "ongoing" && (
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-paper" />
      )}
      {s.label}
    </span>
  );
}
