/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#2D5A1B",
          light: "#3D7A26",
          dark: "#1A3A0F",
        },
        meadow: {
          DEFAULT: "#eac800",
          light: "#f0d500",
          dark: "#c9aa00",
        },
        bark: {
          DEFAULT: "#8B5E3C",
          light: "#A8784F",
          dark: "#6B4828",
        },
        cream: {
          DEFAULT: "#fefef2",
          light: "#fefef8",
          dark: "#f5f5e2",
        },
        moss: "#4A7C3F",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["Nunito", "sans-serif"],
      },
    },
  },
  plugins: [],
};
