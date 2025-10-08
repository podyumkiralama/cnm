/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#815be0",
        accent: "#2a9c10",
        neutral: "#0f172a",
        bg: "#fcfcfc",
        muted: "#f1f5f9"
      },
      borderRadius: { '2xl': '1rem' }
    },
  },
  plugins: [],
}