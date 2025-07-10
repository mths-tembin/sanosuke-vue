/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'skippy': ['"skippy-sharp"', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1.5rem', { lineHeight: '2.25rem' }],
        'lg': ['1.875rem', { lineHeight: '2.5rem' }],
        'xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '2xl': ['3rem', { lineHeight: '1' }],
        '3xl': ['3.75rem', { lineHeight: '1' }],
        '4xl': ['4.5rem', { lineHeight: '1' }],
        '5xl': ['6rem', { lineHeight: '1' }],
        '6xl': ['7.5rem', { lineHeight: '1' }],
      },
    },
  },
  plugins: [],
} 