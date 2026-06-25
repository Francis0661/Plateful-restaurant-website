/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "hero-pattern": "url('/food-bg.jpg')",
      },

      boxShadow: {
        "glow-blue":   "0 0 8px 2px rgba(59, 130, 246, 0.8)",
        "glow-red":    "0 0 8px 2px rgba(239, 68, 68, 0.8)",
        "glow-green":  "0 0 8px 2px rgba(34, 197, 94, 0.8)",
        "glow-purple": "0 0 8px 2px rgba(168, 85, 247, 0.8)",
      },
    },
  },
  plugins: [],
};
