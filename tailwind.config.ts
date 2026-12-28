import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  darkMode: "class",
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
          paper: "rgb(var(--civic-paper) / <alpha-value>)",
          "surface-low": "rgb(var(--civic-surface-low) / <alpha-value>)",
          surface: "rgb(var(--civic-surface) / <alpha-value>)",
          card: "rgb(var(--civic-card) / <alpha-value>)",
          variant: "rgb(var(--civic-variant) / <alpha-value>)",
          "on-dark": "rgb(var(--civic-on-dark) / <alpha-value>)",
          "on-gold": "rgb(var(--civic-on-gold) / <alpha-value>)",
          "logo-bg": "rgb(var(--civic-logo-bg) / <alpha-value>)",
          ink: "rgb(var(--civic-ink) / <alpha-value>)",
          "ink-soft": "rgb(var(--civic-ink-soft) / <alpha-value>)",
          muted: "rgb(var(--civic-muted) / <alpha-value>)",
          line: "rgb(var(--civic-line) / <alpha-value>)",
          outline: "rgb(var(--civic-outline) / <alpha-value>)",
          emerald: "rgb(var(--civic-emerald) / <alpha-value>)",
          "emerald-dark": "rgb(var(--civic-emerald-dark) / <alpha-value>)",
          forest: "rgb(var(--civic-forest) / <alpha-value>)",
          band: "rgb(var(--civic-band) / <alpha-value>)",
          "band-deep": "rgb(var(--civic-band-deep) / <alpha-value>)",
          accent: "rgb(var(--civic-accent) / <alpha-value>)",
          "accent-hover": "rgb(var(--civic-accent-hover) / <alpha-value>)",
          "sage-light": "rgb(var(--civic-sage-light) / <alpha-value>)",
          gold: "rgb(var(--civic-gold) / <alpha-value>)",
          "gold-accent": "rgb(var(--civic-gold-accent) / <alpha-value>)",
          "gold-bright": "rgb(var(--civic-gold-bright) / <alpha-value>)",
          crimson: "rgb(var(--civic-crimson) / <alpha-value>)",
          danger: "rgb(var(--civic-danger) / <alpha-value>)",
        },
      },
    },
  },
};
