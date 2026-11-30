import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: { xs: "420px" },
      colors: {
        ink: "#141210",
        "ink-2": "#1C1917",
        "ink-3": "#272220",
        cream: "#EDE6D8",
        "cream-dim": "#A39B8C",
        "cream-faint": "#948B7C",
        brass: "#C8A96A",
        "brass-dim": "#8A7446",
        signal: "#4B9E7F",
        alert: "#C4674F",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { prose: "68ch" },
    },
  },
  plugins: [],
};

export default config;
