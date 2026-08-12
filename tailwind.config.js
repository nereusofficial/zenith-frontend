/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: "#0d0d12",
        card: "#1a1a24",
        border: "#333333",
        accent: "#4da6ff",
        success: "#4dff88",
        danger: "#ff5555",
        rankE: "#8a8a8a",
        rankD: "#4da6ff",
        rankC: "#4dff88",
        rankB: "#ffd24d",
        rankA: "#ff8c4d",
        rankS: "#ff4d6a",
      },
    },
  },
  plugins: [],
};