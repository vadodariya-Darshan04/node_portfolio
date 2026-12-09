/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sun: { DEFAULT: '#ffd60a', soft: '#ffe86b', deep: '#e6bf00' },
        ink: { DEFAULT: '#111111', soft: '#1b1b1b' },
        coral: '#ff5a36',
      },
      fontFamily: {
        display: ['Archivo', 'Arial Black', 'sans-serif'],
        body: ['"Space Mono"', 'ui-monospace', 'monospace'],
        code: ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        caret: { '50%': { opacity: '0' } },
        show: { from: { opacity: '0', transform: 'translateX(-8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        floaty: 'floaty 5.5s ease-in-out infinite',
        caret: 'caret 1s steps(1) infinite',
        show: 'show .5s ease forwards',
      },
    },
  },
  plugins: [],
}
