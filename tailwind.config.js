/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2d3436',
        secondary: '#d4a574',
        light: '#f5f5f5',
      },
    },
  },
  plugins: [],
}
