import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#4fc3f7",
        "accent-soft": "#b3e5fc",
        ink: "#111111",
        slate: "#32323a"
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "ui-sans-serif", "system-ui", "sans-serif"],
        marker: ["var(--font-marker)", "var(--font-montserrat)", "cursive"]
      },
      boxShadow: {
        pop: "6px 6px 0 0 #111111",
        "pop-accent": "6px 6px 0 0 #4fc3f7"
      }
    }
  },
  plugins: []
};

export default config;
