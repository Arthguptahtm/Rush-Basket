/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    '../admin/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#f3fbf7',
          100: '#e6f7ef',
          200: '#c9efdf',
          300: '#9fe2c9',
          400: '#6fd0ad',
          500: '#47b98f',
          600: '#349673',
          700: '#2e7b60',
          800: '#285f4c',
          900: '#214d3e',
        },
        seafoam: {
          100: '#d3f5ef',
          200: '#a9ebdf',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
        cursive: ['"Dancing Script"', 'cursive']
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(8deg)' },
          '100%': { transform: 'translateY(0) rotate(0deg)' },
        },
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-slow': 'float 12s ease-in-out infinite',
        'float-slower': 'float 16s ease-in-out infinite',
        'pulse-slow': 'pulse 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
