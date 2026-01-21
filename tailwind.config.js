/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#16163d',
        accent: '#ff6b35',
        border: '#c1c5ce',
        'text-secondary': '#666666',
        'text-tertiary': '#979eae',
        error: '#f45151',
        'bg-light': '#f5f5f5',
      },
    },
  },
  plugins: [],
};
