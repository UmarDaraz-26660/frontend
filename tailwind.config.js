/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#C39A5D", // Approximate golden/brass color from SKF Decor
        secondary: "#1A1A1A", // Dark theme background
        accent: "#E2CFAD", // Lighter golden color
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or matching font
      }
    },
  },
  plugins: [],
}
