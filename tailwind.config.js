/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        steel: {
          950: '#0A1B3D',
          900: '#0F2A5C',
          800: '#15397A',
          700: '#1D4B99',
          600: '#3868B8',
          400: '#7C9CD6',
          200: '#C6D5EF',
          100: '#E0E9F8',
          50:  '#EEF3FB',
        },
        signal: {
          DEFAULT: '#D62828',
          dark: '#AE1F1F',
          light: '#E85252',
        },
        gold: {
          DEFAULT: '#C9A227',
          dark: '#A6841C',
          light: '#E0BE4E',
        },
        ok: '#2F855A',
        warn: '#B7791F',
      },
      fontFamily: {
        display: ['var(--font-oswald)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      clipPath: {
        hex: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
      },
    },
  },
  plugins: [],
}
