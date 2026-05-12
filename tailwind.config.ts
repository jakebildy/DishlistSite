import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FBF8F3",
          100: "#F6F0E5",
          200: "#EDE2CB",
        },
        forest: {
          50: "#EAF4EF",
          100: "#C7E2D2",
          200: "#8FC7A8",
          300: "#56AB7E",
          400: "#2D8A5C",
          500: "#1B6B47",
          600: "#125136",
          700: "#0C3D29",
          800: "#082A1C",
          900: "#051A11",
        },
        ember: {
          50: "#FFF4EE",
          100: "#FFE2D1",
          200: "#FFC09A",
          300: "#FF9A63",
          400: "#FF7838",
          500: "#F25A1B",
          600: "#CC4612",
          700: "#9F360D",
        },
      },
      fontFamily: {
        sans: [
          "InterVariable",
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        display: [
          "InterVariable",
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(8, 42, 28, 0.06), 0 12px 32px -12px rgba(8, 42, 28, 0.18)",
        soft: "0 1px 2px rgba(8, 42, 28, 0.04), 0 8px 24px -12px rgba(8, 42, 28, 0.12)",
        ring: "0 0 0 1px rgba(8, 42, 28, 0.06)",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(rgba(8,42,28,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(8,42,28,0.06) 1px, transparent 1px)",
        "noise":
          "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "ticker": "ticker 30s linear infinite",
        "pulse-slow": "pulseSlow 3.5s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
