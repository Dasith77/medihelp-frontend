/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E8F5F5',
          100: '#D1EBEB',
          200: '#A3D7D7',
          300: '#75C3C3',
          400: '#5D9B9B',
          500: '#5D9B9B',
          600: '#4A8585',
          700: '#3D7A7A',
          800: '#2F5F5F',
          900: '#1F4040',
        },
        teal: {
          DEFAULT: '#5D9B9B',
          dark: '#3D7A7A',
          light: '#E8F5F5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
