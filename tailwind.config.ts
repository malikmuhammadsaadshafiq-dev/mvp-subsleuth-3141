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
        base: "#0d1117",
        raised: "#161b22",
        overlay: "#010409",
        hover: "#21262d",
        active: "#30363d",
        "border-default": "#30363d",
        "border-strong": "#8b949e",
        accent: "#3fb950",
        "accent-hover": "#2ea043",
        "text-primary": "#c9d1d9",
        "text-secondary": "#8b949e",
        "text-tertiary": "#6e7681",
        error: "#e5484d",
        warning: "#f0a000",
        success: "#30a46c",
      },
      fontFamily: {
        mono: ["Fira Code", "monospace"],
      },
      animation: {
        typing: "typing 3.5s steps(30) forwards",
        blink: "blink 0.75s step-end infinite",
        fadeIn: "fadeIn 0.15s ease-out",
        slideIn: "slideIn 0.2s ease-out",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        typing: { from: { width: "0" }, to: { width: "100%" } },
        blink: { "from, to": { borderColor: "transparent" }, "50%": { borderColor: "#3fb950" } },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideIn: { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        shimmer: { "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } },
      },
    },
  },
  plugins: [],
};
export default config;