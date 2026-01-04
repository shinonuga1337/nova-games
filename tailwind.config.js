/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        novaDark: '#0b0e14',
        novaCard: '#1a202c',
        novaBlue: '#3b82f6',
        novaGray: '#94a3b8',
      }
    },
  },
  plugins: [],
}