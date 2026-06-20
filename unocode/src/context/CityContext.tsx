import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ViewMode = "city" | "area";

interface CityState {
  /** "all" means whole-Bengaluru view; otherwise an area id */
  area: string;
  setArea: (a: string) => void;
  viewMode: ViewMode;
  setViewMode: (v: ViewMode) => void;
  /** the area applied to queries — "all" in city view, the chosen area otherwise */
  effectiveArea: string;
}

const Ctx = createContext<CityState | null>(null);

const KEY = "unocode.city.v1";

export function CityProvider({ children }: { children: ReactNode }) {
  const [area, setArea] = useState<string>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("city");

  // hydrate once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s.area) setArea(s.area);
        if (s.viewMode) setViewMode(s.viewMode);
      }
    } catch {
      /* ignore */
    }
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ area, viewMode }));
    } catch {
      /* ignore */
    }
  }, [area, viewMode]);

  const value = useMemo<CityState>(() => {
    const effectiveArea = viewMode === "area" ? area : "all";
    return { area, setArea, viewMode, setViewMode, effectiveArea };
  }, [area, viewMode]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCity() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCity must be used inside CityProvider");
  return ctx;
}
