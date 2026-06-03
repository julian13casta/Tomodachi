/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'red-acento': '#B91C1C',
        'red-hover': '#991B1B',
        'negro-base': '#0C0C0C',
        'negro-suave': '#1A1A1A',
        'blanco-contraste': '#FFFFFF',
        'crema': '#F8F5F0',
        'crema-oscuro': '#EDE8E0',
        'gris-neutro': '#6B7280',
        'gris-claro': '#D1D5DB',
        'dorado-suave': '#C9A227',
        'dorado-claro': '#E8D5A3',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        japon: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(12, 12, 12, 0.08)',
        'card-hover': '0 12px 40px -8px rgba(12, 12, 12, 0.15)',
        nav: '0 1px 0 rgba(255,255,255,0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
