/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        devai: {
          teal: "#0f4c5c", // Primary Text / Dark Elements
          gold: "#F4A300", // New Background
          white: "#FFFFFF", // New Accent / Cards
          "teal-dark": "#0a3540",
          "gold-light": "#ffc556", // Lighter gold for gradients
        },
      },
      fontFamily: {
        octin: ["var(--font-octin)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
