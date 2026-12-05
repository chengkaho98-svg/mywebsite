/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0A2540',
        accent: '#7FD1C9',
        mist: '#F2F8F8',
      },
      fontFamily: {
        heading: ['Inter', 'PingFang HK', 'Microsoft JhengHei', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'PingFang HK', 'Microsoft JhengHei', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 60px -34px rgba(10, 37, 64, 0.45)',
        lift: '0 30px 70px -40px rgba(10, 37, 64, 0.55)',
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
