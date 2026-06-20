import { useEffect, useState } from "react";
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Sun,
  type LucideIcon,
} from "lucide-react";

/** Bengaluru coordinates. */
const LAT = 12.9716;
const LON = 77.5946;

interface WeatherState {
  temp: number;
  code: number;
}

/** Map WMO weather codes to a label + icon. */
function describe(code: number): { label: string; Icon: LucideIcon } {
  if (code === 0) return { label: "Clear", Icon: Sun };
  if (code <= 2) return { label: "Sunny", Icon: CloudSun };
  if (code === 3) return { label: "Cloudy", Icon: Cloud };
  if (code === 45 || code === 48) return { label: "Fog", Icon: CloudFog };
  if (code >= 51 && code <= 57) return { label: "Drizzle", Icon: CloudDrizzle };
  if (code >= 61 && code <= 67) return { label: "Rain", Icon: CloudRain };
  if (code >= 80 && code <= 82) return { label: "Showers", Icon: CloudRain };
  if (code >= 95) return { label: "Storm", Icon: CloudLightning };
  return { label: "Cloudy", Icon: Cloud };
}

/**
 * Live Bengaluru weather, top-left of the masthead. Uses Open-Meteo's free,
 * key-less endpoint (CORS-enabled) so it runs fully client-side on Vercel.
 * Falls back silently if the network is unavailable.
 */
export function Weather() {
  const [w, setW] = useState<WeatherState | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,weather_code&timezone=Asia%2FKolkata`,
      { signal: ac.signal }
    )
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const temp = d?.current?.temperature_2m;
        const code = d?.current?.weather_code;
        if (typeof temp === "number" && typeof code === "number") {
          setW({ temp: Math.round(temp), code });
        } else {
          setFailed(true);
        }
      })
      .catch(() => setFailed(true));
    return () => ac.abort();
  }, []);

  if (failed && !w) {
    // Minimal, non-blocking fallback.
    return (
      <span className="inline-flex items-center gap-1.5 font-bold text-ink">
        <CloudSun className="h-4 w-4" strokeWidth={2.5} />
        <span className="font-mono text-xs">Bengaluru</span>
      </span>
    );
  }

  if (!w) {
    return (
      <span className="inline-flex items-center gap-1.5 font-bold text-ink/40">
        <CloudSun className="h-4 w-4" strokeWidth={2.5} />
        <span className="font-mono text-xs">—°C</span>
      </span>
    );
  }

  const { label, Icon } = describe(w.code);

  return (
    <span
      className="inline-flex items-center gap-1.5 font-bold text-ink"
      title={`Bengaluru · ${label} · ${w.temp}°C`}
    >
      <Icon className="h-4 w-4" strokeWidth={2.5} />
      <span className="font-mono text-sm tabular-nums">{w.temp}°C</span>
      <span className="hidden font-mono text-xs uppercase tracking-wide text-ink sm:inline">
        Bengaluru · {label}
      </span>
    </span>
  );
}
