// tailwind.config.cjs
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // body’de inter.className + sistem fallback kullanıyoruz
        sans: ["system-ui","-apple-system","Segoe UI","Roboto","Arial","sans-serif"],
      },
      colors: {
        primary: "#6366f1",
        accent: "#10b981",
        neutral: "#0f1115",
      },
    },
  },
  plugins: [],
};
