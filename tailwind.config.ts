import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1440px"
    },
    extend: {
      colors: {
        bg: "var(--color-bg)",
        text: "var(--color-text)",
        violet: "var(--color-violet)",
        teal: "var(--color-teal)",
        coral: "var(--color-coral)",
        surface: "var(--color-surface)",
        border: "var(--color-border)"
      },
      fontFamily: {
        display: ["Clash Display", "system-ui", "sans-serif"],
        body: ["Satoshi", "system-ui", "sans-serif"]
      },
      opacity: {
        3: "0.03",
        8: "0.08",
        12: "0.12",
        14: "0.14",
        18: "0.18",
        28: "0.28",
        35: "0.35",
        38: "0.38",
        42: "0.42",
        45: "0.45",
        48: "0.48",
        52: "0.52",
        55: "0.55",
        58: "0.58",
        62: "0.62",
        66: "0.66",
        68: "0.68",
        72: "0.72",
        76: "0.76",
        85: "0.85",
        88: "0.88",
        92: "0.92"
      },
      boxShadow: {
        glow: "0 0 48px rgba(108, 99, 255, 0.28)",
        teal: "0 0 36px rgba(0, 255, 204, 0.2)",
        coral: "0 0 36px rgba(255, 77, 109, 0.22)"
      },
      backgroundImage: {
        "radial-violet": "radial-gradient(circle at center, rgba(108, 99, 255, 0.28), transparent 58%)",
        "radial-teal": "radial-gradient(circle at center, rgba(0, 255, 204, 0.2), transparent 60%)",
        "grid-noise":
          "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)"
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marqueeReverse 30s linear infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" }
        },
        marqueeReverse: {
          "0%": { transform: "translate3d(-50%, 0, 0)" },
          "100%": { transform: "translate3d(0, 0, 0)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.08)" }
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(20px, -20px) scale(1.06)" },
          "66%": { transform: "translate(-15px, 15px) scale(0.96)" }
        }
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.19, 1, 0.22, 1)"
      }
    }
  },
  plugins: []
};

export default config;
