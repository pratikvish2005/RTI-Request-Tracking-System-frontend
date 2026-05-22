/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dbe3ff',
          200: '#b8c7ff',
          300: '#8ea1ff',
          400: '#6277ff',
          500: '#3750f8',
          600: '#2b40d6',
          700: '#2331a8',
          800: '#1e2b7e',
          900: '#19235d',
        },
        saffron: '#ff7f00',
      },
      boxShadow: {
        glow: '0 24px 80px rgba(13, 71, 161, 0.12)',
      },
      backgroundImage: {
        'hero-parliament': "url('/src/assets/hero.png')",
      },
    },
  },
  plugins: [],
};
