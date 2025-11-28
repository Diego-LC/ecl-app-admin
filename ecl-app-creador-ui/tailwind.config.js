/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        customPurple: {
          lightest: '#b99dd8', // Más claro
          lighter: '#8c44d3',  // Un poco más claro
          default: '#6a32ae',  // Color predeterminado
          darker: '#48236f',   // Un poco más oscuro
          darkest: '#2c1544',  // Más oscuro
          background: '#11081a' // Fondo más oscuro
        },
        customYellow: {
          lightest: '#fde047', // yellow-300
          lighter: '#facc15',  // yellow-400
          default: '#ca8a04',  // yellow-600
          darker: '#a16207',   // yellow-700
          darkest: '#713f12',  // yellow-900
        },
        customRed: {
          default: '#e3342f',
          hover: '#cc1f1a'
        }
      },
    },
  },
  plugins: [],
}