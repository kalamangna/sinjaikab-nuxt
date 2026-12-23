import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        civic: {
          paper: "#F9FAF8",
          surface: "#EDEEEC",
          ink: "#191C1B",
          "ink-soft": "#2E3130",
          muted: "#3F4940",
          line: "#E1E3E1",
          emerald: "#046C3B",
          "emerald-dark": "#00512B",
          gold: "#904D00",
          crimson: "#7B2A34",
        },
      },
    },
  },
};
