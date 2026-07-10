/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./404.html",
    "./assets/js/**/*.js"
  ],
  darkMode: 'class', // Enable dark mode manually via a class
  theme: {
    extend: {
      colors: {
        background: '#FFF9F3',
        primary: '#4B2E2A',
        secondary: '#F5E8D3',
        accent: '#D4A017',
        text: '#2C1D18',
        success: '#2E7D32',
        // Dark mode variants
        darkBg: '#1F1412',
        darkSurface: '#2F1E1B',
        darkText: '#FDF6EE',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(75, 46, 42, 0.08)',
        'glow': '0 0 20px rgba(212, 160, 23, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
