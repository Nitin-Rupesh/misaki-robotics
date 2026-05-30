import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#2572EA",
        navy: "#152154",
        darkBg: "#0A0F1A",
        darkCard: "#151C2C",
        darkCardSecondary: "#1A2332",
        mutedText: "#ABAFC1",
        grayText: "#737A98",
        successText: "#22C55E",
        goldText: "#FBC34B",
        lightBg: "#FFFFFF",
        lightSectionBg: "#EDF0F7",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
