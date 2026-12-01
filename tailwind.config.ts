import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FAF9F6",
          100: "#F5F3EF",
          200: "#EAE6DF",
          300: "#DDD7CD",
          400: "#C5BCAD",
        },
        stone: {
          warm: "#ECE8E1",
          travertine: "#E5DFC5",
          plaster: "#F4F1EA",
        },
        luxury: {
          black: "#11100F",
          charcoal: "#1C1B1A",
          walnut: "#2C2523",
          taupe: "#7F7771",
          sandstone: "#EBE6DD",
          ivory: "#FBFBF9",
          brass: "#C2A878",
          bronze: "#967A53",
          gold: "#D4AF37",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Playfair Display", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Cormorant Garamond'", "Didot", "serif"],
      },
      letterSpacing: {
        widest: ".25em",
        ultra: ".35em",
      },
      animation: {
        "fade-in": "fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-up": "fadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "slow-pan": "slowPan 24s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowPan: {
          "0%": { transform: "scale(1.05) translate(0%, 0%)" },
          "100%": { transform: "scale(1.15) translate(-1%, -1%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
