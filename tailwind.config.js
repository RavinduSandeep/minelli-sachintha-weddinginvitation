/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#fefcf7",
          100: "#fdf9ef",
          200: "#f7f1e1",
        },
        royal: {
          50: "#eef4fb",
          100: "#d6e4f3",
          200: "#a8c3e3",
          300: "#7aa1d3",
          400: "#4c7fc3",
          500: "#1f5db3",
          600: "#194a8f",
          700: "#13386b",
          800: "#0d2647",
          900: "#081a33",
        },
        gold: {
          100: "#fbf3df",
          200: "#f3e0a8",
          300: "#e7c66a",
          400: "#d4af37",
          500: "#bf9a2e",
          600: "#9a7a22",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"],
        script: ["var(--font-great-vibes)", "Great Vibes", "cursive"],
      },
      boxShadow: {
        card: "0 10px 40px -10px rgba(13, 38, 71, 0.25)",
        soft: "0 6px 24px -8px rgba(13, 38, 71, 0.18)",
        gold: "0 4px 18px -4px rgba(212, 175, 55, 0.45)",
      },
      backgroundImage: {
        "ivory-gradient":
          "radial-gradient(1200px 800px at 10% -10%, #eaf2fb 0%, transparent 50%), radial-gradient(1000px 700px at 110% 10%, #fbf3df 0%, transparent 55%), linear-gradient(180deg, #fefcf7 0%, #f5f9ff 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
