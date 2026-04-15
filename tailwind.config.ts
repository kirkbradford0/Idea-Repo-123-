import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#06080d",
        surface: "#0c1018",
        "surface-raised": "#111827",
        melon: "#ED7824",
        "melon-dim": "rgba(237,120,36,0.10)",
        green: "#22c55e",
        muted: "#64748b",
        body: "#e2e8f0",
        border: "rgba(255,255,255,0.07)",
        "border-accent": "rgba(237,120,36,0.35)",
        // Record Kit terminal theme
        "rk-bg": "#000000",
        "rk-green": "#00FF41",
        "rk-dim": "rgba(0,255,65,0.12)",
        "rk-border": "rgba(0,255,65,0.25)",
        "rk-muted": "rgba(255,255,255,0.45)",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
