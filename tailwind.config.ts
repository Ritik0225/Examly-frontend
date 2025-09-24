/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        examly: {
          primary: "#2563eb",   // blue
          secondary: "#f59e0b", // yellow
          danger: "#dc2626",    // red
        },
      },
    },
  },
  plugins: [],
}
