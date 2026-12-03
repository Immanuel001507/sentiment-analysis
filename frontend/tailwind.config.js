/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sentiment: {
          veryPositive: '#10B981', // Emerald 500
          positive: '#06B6D4',     // Cyan 500
          neutral: '#64748B',      // Slate 500
          negative: '#F59E0B',     // Amber 500
          veryNegative: '#EF4444', // Red 500
        }
      }
    },
  },
  plugins: [],
}
