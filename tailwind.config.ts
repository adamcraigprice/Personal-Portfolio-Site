import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          alt: "hsl(var(--accent-alt))",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1100px",
      },
      keyframes: {
        "drift-a": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(6%, -4%, 0) scale(1.12)" },
        },
        "drift-b": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1.05)" },
          "50%": { transform: "translate3d(-7%, 5%, 0) scale(0.95)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        // The packet on the project flow diagram: across on wide screens, down on
        // narrow ones. Each edge gets a quarter of the loop, so staggering the
        // edges by a quarter reads as one packet moving through the graph.
        "packet-x": {
          "0%": { left: "0%", opacity: "0" },
          "3%, 22%": { opacity: "1" },
          "25%, 100%": { left: "100%", opacity: "0" },
        },
        "packet-y": {
          "0%": { top: "0%", opacity: "0" },
          "3%, 22%": { opacity: "1" },
          "25%, 100%": { top: "100%", opacity: "0" },
        },
      },
      animation: {
        "drift-a": "drift-a 24s ease-in-out infinite",
        "drift-b": "drift-b 31s ease-in-out infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "packet-x": "packet-x 5s linear infinite both",
        "packet-y": "packet-y 5s linear infinite both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
