/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'pink-cream': '#F3ECE4',
        'pink-rose': '#D9B6A3',
        'pink-terracotta': '#D88B79',
        'red-brick': '#A71F13',
      },
    },
  },
  plugins: [],
};
