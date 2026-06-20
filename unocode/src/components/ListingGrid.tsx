import { Inbox } from "lucide-react";
import type { Listing } from "@/data/types";
import { ListingCard } from "./ListingCard";

export function ListingGrid({
  listings,
  onOpen,
  emptyHint,
}: {
  listings: Listing[];
  onOpen: (l: Listing) => void;
  emptyHint?: string;
}) {
  if (listings.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 border-2 border-dashed border-rule px-6 py-16 text-center">
        <Inbox className="h-8 w-8 text-ink-faint" />
        <p className="font-headline text-xl text-ink">Nothing on the wire here</p>
        <p className="max-w-sm font-serif text-sm text-ink-soft">
          {emptyHint ??
            "Try widening the area, clearing filters, or switching to the all-Bengaluru view."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} onOpen={onOpen} />
      ))}
    </div>
  );
}
