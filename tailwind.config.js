/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:    ['var(--font-jakarta)',   'system-ui', 'sans-serif'],
      },
      colors: {
        /* Light */
        paper:   '#F8F6F1',
        ink:     '#0F0E0B',
        terra:   '#C25C3F',
        warm:    '#7B7266',
        rule:    '#E6E2DA',
        sheet:   '#EEEAE4',
        /* Dark */
        night:   '#0C0B09',
        ghost:   '#EDE8DE',
        ember:   '#E07558',
        ash:     '#8C8378',
        groove:  '#252320',
        coal:    '#161513',
      },
      maxWidth: { site: '1320px' },
      animation: {
        ticker: 'ticker 28s linear infinite',
        blink:  'blink 2s ease-in-out infinite',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.2' },
        },
      },
    },
  },
  plugins: [],
};
