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
        // Clutch Heat signature palette
        ink: "#0A060E",
        inkBand: "#100916",
        inkCard: "#140D1C",
        porcelain: "#FAF7F4",
        pearl: "#F2EEF6",
        heatOrange: "#FF5A1F",
        heatOrangeLight: "#FF7A45",
        heatOrangeDark: "#C93B08",
        heatMagenta: "#FF2E88",
        heatMagentaLight: "#FF5FA2",
        heatMagentaDark: "#C82266",
        heatViolet: "#7B5CFF",
        heatVioletLight: "#A78BFA",
        porcelainText: "#FAF7F5",
        lilacMist: "#C4B8CC",
        plumMuted: "#8E8099",
        inkText: "#120B18",
        inkBody: "#4A3F55",
        inkSubtle: "#685C75",

        // Retained for ?hero=legacy and ?look=legacy rollback compatibility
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
