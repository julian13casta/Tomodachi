/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'red-acento': '#CC0000',
        'negro-base': '#1A1A1A',
        'blanco-contraste': '#FFFFFF',
        'gris-neutro': '#A8A8A8',
        'dorado-suave': '#FFC72C',
      },
      fontFamily: {
        'japon': ['Japon', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
