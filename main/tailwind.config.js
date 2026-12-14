import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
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
  plugins: [
    // `short:` = phones held sideways: wide enough for sm/md, but very little height.
    // Defined as a variant (not an object in `screens`) so Tailwind's min-[..]/max-[..] variants keep working.
    // Plugin variants are emitted before the sm/md/lg screen rules, so `:root &` raises specificity
    // to let short: still override them, as it did when it was the last screen.
    plugin(({ addVariant }) => {
      addVariant('short', '@media (orientation: landscape) and (max-height: 500px) { :root & }');
    }),
  ],
}
