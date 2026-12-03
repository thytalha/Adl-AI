/** @type {import('tailwindcss').Config} */
// Theme tokens sampled from AdlAI_Slides_Option1_Academic.pptx — see THEME.md
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 900: "#143628", 800: "#1E4D3A", 700: "#265C47", 100: "#EEF3EF", 50: "#F7FAF8" },
        gold: { 600: "#A9822F", 500: "#C19A3A", 100: "#F7EED3" },
        ink: "#1F2421"
      },
      fontFamily: {
        serif: ["Georgia", "'Times New Roman'", "serif"],
        sans: ["system-ui", "'Segoe UI'", "Roboto", "Helvetica", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
