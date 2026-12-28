import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      screens: {
        "3xl": "1920px",
      },
      fontFamily: {
        display: ['"Cormorant"', "Georgia", "ui-serif", "serif"],
        sans: ['"Merriweather Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"Spline Sans Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        civic: {
          paper: "#FCF9F0",
          "surface-low": "#F6F3EA",
          surface: "#F1EEE5",
          variant: "#DBE5DC",
          "on-dark": "#F4F1E8",
          ink: "#1C1C17",
          "ink-soft": "#202B26",
          muted: "#3F4943",
          line: "#BFC9C0",
          outline: "#707972",
          emerald: "#004129",
          "emerald-dark": "#002F1D",
          forest: "#075B3C",
          "sage-light": "#BCE7CF",
          gold: "#765A00",
          "gold-accent": "#D8AC32",
          "gold-bright": "#FECE52",
          crimson: "#BA1A1A",
        },
      },
    },
  },
};
