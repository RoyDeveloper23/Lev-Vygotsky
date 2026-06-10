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
        forest: {
          50: "#f0f7f0",
          100: "#dceddc",
          200: "#bbdcbb",
          300: "#8dc38d",
          400: "#5da05d",
          500: "#3d823d",
          600: "#2d682d",
          700: "#245324",
          800: "#1e421e",
          900: "#193719",
        },
        gold: {
          400: "#d4a843",
          500: "#c49a30",
          600: "#a8821f",
        },
        cream: "#faf8f3",
        parchment: "#f2ede0",
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body: ["Palatino Linotype", "Palatino", "Book Antiqua", "Georgia", "serif"],
        sans: ["Trebuchet MS", "Helvetica Neue", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "hero-pattern": "radial-gradient(ellipse at 60% 40%, #1e421e 0%, #0d1f0d 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
