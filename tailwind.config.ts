import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "var(--ink)",
          muted: "var(--ink-muted)",
        },
        canvas: "var(--canvas)",
        accent: "var(--accent)",
        lime: "var(--accent-2)",
        violet: "var(--accent-3)",
        cyan: "var(--accent-4)",
        cyber: "var(--accent-5)",
        glow: "var(--glow)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "ui-serif", "Georgia"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
      },
      fontSize: {
        hero: "clamp(3rem, 12vw, 12rem)",
        display: "clamp(2rem, 6vw, 5rem)",
      },
      letterSpacing: {
        tightest: "-0.05em",
      },
      animation: {
        "fade-in": "fade-in 0.6s ease forwards",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
