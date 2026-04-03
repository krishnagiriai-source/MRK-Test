import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "mrk-green":       "#4A7C2F",
        "mrk-maroon":      "#3D0A0A",
        "mrk-leaf":        "#6DB33F",
        "mrk-gold":        "#C9A84C",
        "mrk-cream":       "#FAF7F2",
        "mrk-dark":        "#0A0A0A",
        "mrk-gray":        "#6B6B6B",
        "mrk-green-light": "#EAF3E0",
      },
      fontFamily: {
        sans:     ["'Inter'", "system-ui", "sans-serif"],
        playfair: ["'Lora'", "Georgia", "serif"],
        crimson:  ["'Inter'", "system-ui", "sans-serif"],
      },
      animation: {
        "marquee":      "marquee 28s linear infinite",
        "marquee-r":    "marquee-r 28s linear infinite",
        "tick-l":       "tick-l 35s linear infinite",
        "tick-r":       "tick-r 35s linear infinite",
        "bounce-slow":  "bounce-slow 2s ease-in-out infinite",
        "ping-ring":    "ping-ring 2s cubic-bezier(0,0,0.2,1) infinite",
        "fade-up":      "fade-up 0.9s ease both",
      },
      keyframes: {
        "marquee":     { "0%": { transform: "translateX(0)" },    "100%": { transform: "translateX(-50%)" } },
        "marquee-r":   { "0%": { transform: "translateX(-50%)" }, "100%": { transform: "translateX(0)" } },
        "tick-l":      { "0%": { transform: "translateX(0)" },    "100%": { transform: "translateX(-50%)" } },
        "tick-r":      { "0%": { transform: "translateX(-50%)" }, "100%": { transform: "translateX(0)" } },
        "bounce-slow": { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(8px)" } },
        "ping-ring":   { "75%,100%": { transform: "scale(1.5)", opacity: "0" } },
        "fade-up":     { from: { opacity: "0", transform: "translateY(28px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};
export default config;
