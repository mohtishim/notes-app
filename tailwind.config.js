/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        "2xl": "18px",
      },
      boxShadow: {
        "2xl": "0 8px 30px rgba(2,6,23,0.08)",
      },
    },
  },
  plugins: [],
};
