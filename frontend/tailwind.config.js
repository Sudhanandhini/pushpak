/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: '#f2854a',
          light: '#f5a07a',
          dark: '#d9673a',
        },
        slate: {
          brand: '#697687',
          dark: '#3d4a56',
          light: '#8a98a8',
          xlight: '#f0f2f4',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
