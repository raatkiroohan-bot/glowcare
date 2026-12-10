/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FDFBF7',
        cream: '#FAF6EF',
        sand: '#EDE6DA',
        beige: '#E7DECF',
        earth: '#8A7A68',
        stone2: '#6B5D4F',
        ink: '#1C1917',
        accent: '#7A6A58',
        terracotta: '#B0714F',
        sage: '#8A9A7B',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
