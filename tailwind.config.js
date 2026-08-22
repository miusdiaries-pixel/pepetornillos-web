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
          950: '#14161A',
          900: '#1C1F24',
          800: '#282C33',
          700: '#3A3F47',
          600: '#565C66',
          400: '#8B909A',
          200: '#C9CCD1',
          100: '#E4E5E8',
          50:  '#EEEFF1',
        },
        signal: {
          DEFAULT: '#E8590C',
          dark: '#C24A08',
          light: '#FF7A2E',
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
