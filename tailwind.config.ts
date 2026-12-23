import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      fontFamily: {
        display: ['"Hanken Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Public Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        civic: {
          paper: "#FFF8F2",
          surface: "#F4EDE6",
          ink: "#1E1B17",
          "ink-soft": "#28241F",
          muted: "#57534E",
          line: "#E8E1DB",
          crimson: "#991B1B",
          "crimson-dark": "#7F1D1D",
          gold: "#B45309",
          emerald: "#15803D",
        },
      },
    },
  },
};
