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
        obsidian: "#050708",
        carbon: "#0B1012",
        graphite: "#162024",
        limeSignal: "#C8FF2E",
        tealKinetic: "#14F1C9",
        emeraldGlow: "#10B981",
        chalk: "#F4F7F6",
        mist: "#94A3A8",
        steel: "#5E6F76",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "'Space Grotesk'", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "'Instrument Serif'", "Georgia", "serif"],
        sans: ["var(--font-plus-jakarta)", "'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "'JetBrains Mono'", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
