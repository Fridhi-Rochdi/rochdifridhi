import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: "#06070a",
        panel: "#0d1016",
        electric: "#3170ff",
        violetia: "#8957ff",
        mint: "#48e0ad"
      },
      boxShadow: {
        command: "0 36px 100px rgba(0, 0, 0, 0.58)"
      }
    }
  },
  plugins: []
};

export default config;
