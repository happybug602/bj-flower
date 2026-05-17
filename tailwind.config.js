/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        serif: ['"Noto Serif SC"', "Georgia", "serif"],
        sans: ['"Noto Sans SC"', "system-ui", "sans-serif"],
      },
      colors: {
        garden: {
          50: "#f0fdf0",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#2D5A27",
          600: "#245620",
          700: "#1a4518",
          800: "#153512",
          900: "#0f260d",
        },
        bloom: {
          50: "#fdf2f8",
          100: "#fce7f3",
          200: "#fbcfe8",
          300: "#f9a8d4",
          400: "#E8A0BF",
          500: "#d4739e",
          600: "#be4d7d",
          700: "#9d3a62",
          800: "#7c2d4e",
          900: "#5c1f3a",
        },
      },
    },
  },
  plugins: [],
};
