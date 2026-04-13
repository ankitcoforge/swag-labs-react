/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E2231A',
        'primary-dark': '#B91C1C',
        secondary: '#3DBA4E',
        'gray-light': '#F8F8F8',
        border: '#EDEDED',
      },
    },
  },
  plugins: [],
};
