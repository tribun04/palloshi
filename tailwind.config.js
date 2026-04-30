/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      colors: {
        'garden-green': '#2d5a3d',
        'garden-light-green': '#4a7c59',
        'garden-bg': '#f5f9f7',
      },
    },
  },
  plugins: [],
}