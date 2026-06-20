import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Vintage newsprint palette
        paper: "#f4efe1",
        "paper-deep": "#ece4d2",
        "paper-edge": "#e2d8c2",
        ink: "#181410",
        "ink-soft": "#3b342b",
        "ink-faint": "#6f6657",
        rule: "#c9bca0",
        accent: "#8a1c1c", // editorial red
        "accent-soft": "#b4493f",
        gold: "#9a7b33",
        sky: "#1f4e5f",
      },
      fontFamily: {
        masthead: ['"Playfair Display"', "Georgia", "serif"],
        headline: ['"Playfair Display"', "Georgia", "serif"],
        serif: ['"PT Serif"', "Georgia", "serif"],
        slab: ['"Zilla Slab"', "Georgia", "serif"],
        mono: ['"Space Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        clip: "3px 3px 0 0 rgba(24,20,16,0.85)",
        "clip-sm": "2px 2px 0 0 rgba(24,20,16,0.85)",
        paper: "0 1px 0 #fff8ec, 0 18px 40px -28px rgba(24,20,16,0.55)",
      },
      backgroundImage: {
        "halftone":
          "radial-gradient(rgba(24,20,16,0.16) 1px, transparent 1px)",
      },
      backgroundSize: {
        halftone: "4px 4px",
      },
      keyframes: {
        "ticker": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        ticker: "ticker 38s linear infinite",
        "fade-up": "fade-up 0.4s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
