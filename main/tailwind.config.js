/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // Phones held sideways: wide enough for sm/md, but very little height.
        short: { raw: '(orientation: landscape) and (max-height: 500px)' },
      },
      colors: {
        sas: {
          navy: '#0b2a63',
          navyDark: '#071f4c',
          navyDeep: '#052051',
          red: '#9b2335',
          redDark: '#7a1f2b',
          gold: '#f0b429',
          goldLight: '#faba28',
          alt: '#f6f6f6',
          tx: '#2b2b2b',
          mu: '#666666'
        }
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      transitionDuration: {
        400: '400ms',
        420: '420ms',
        600: '600ms',
        800: '800ms',
      },
      transitionTimingFunction: {
        sas: 'cubic-bezier(0.34, 0.615, 0.4, 0.985)',
      }
    },
  },
  plugins: [],
}
