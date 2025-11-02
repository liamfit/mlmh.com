/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F0EAD2',
        sage: '#87AE73',
      },
      fontFamily: {
        sans: ['Open Sans', 'Freight Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

