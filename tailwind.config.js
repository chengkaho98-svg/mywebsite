/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#181611',
        cream: '#F3F0E9',
        'cream-card': '#ECE8DC',
        amber: '#E08A3C',
      },
      fontFamily: {
        display: ['"Instrument Serif"', '"Noto Serif TC"', 'Georgia', 'serif'],
        sans: ['Manrope', '"PingFang HK"', '"Microsoft JhengHei"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 60px -34px rgba(24, 22, 17, 0.4)',
        lift: '0 30px 70px -40px rgba(24, 22, 17, 0.5)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
