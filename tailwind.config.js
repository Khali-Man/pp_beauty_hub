/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#c49b78',
        'gold-dark': '#a07855',
        'gold-light': '#d4b896',
        cream: '#f5ede4',
        charcoal: '#080604',
        deep: '#050302',
        'warm-dark': '#0d0a08',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      animation: {
        ticker: 'ticker 28s linear infinite',
        'fade-up': 'fadeUp 0.8s ease both',
        'scroll-pulse': 'scrollPulse 2s ease infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scrollPulse: {
          '0%, 100%': { opacity: '1', transform: 'scaleY(1)' },
          '50%': { opacity: '0.3', transform: 'scaleY(0.5)' },
        },
      },
    },
  },
  plugins: [],
}
