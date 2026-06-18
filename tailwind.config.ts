import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./context/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        muted: "var(--muted)",
        "muted-2": "var(--muted-2)",
        rule: "var(--rule)",
        "rule-2": "var(--rule-2)",
        paper: "var(--paper)",
        "paper-2": "var(--paper-2)",
        "paper-3": "var(--paper-3)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        warn: "var(--warn)",
        ok: "var(--ok)",
      },
      fontFamily: {
        display: ["var(--f-display)"],
        serif: ["var(--f-serif)"],
        mono: ["var(--f-mono)"],
      },
      letterSpacing: {
        tightest: "-0.025em",
        tighter: "-0.02em",
        eyebrow: "0.14em",
      },
      borderRadius: {
        none: "0",
      },
    },
  },
  plugins: [],
};

export default config;
