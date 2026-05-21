import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        cream: "#F5EBD6",
        muted: "#BDB5A3",
        border: "#1F1D1A",
        hint: "#7A7468",
        red: "#D63B30",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-sm": ["clamp(48px, 8vw, 80px)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "hero": ["clamp(64px, 9vw, 100px)", { lineHeight: "0.92", letterSpacing: "-0.025em" }],
        "stat-num": ["clamp(40px, 5vw, 64px)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "label": ["11px", { lineHeight: "1.2", letterSpacing: "0.12em" }],
      },
      borderWidth: {
        "0.5": "0.5px",
      },
      borderColor: {
        DEFAULT: "#1F1D1A",
      },
    },
  },
  plugins: [],
};

export default config;
