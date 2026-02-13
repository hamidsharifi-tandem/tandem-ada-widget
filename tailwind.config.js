/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        brother: ['brother-1816', 'sans-serif'],
      },
    },
  },
  plugins: [],
};