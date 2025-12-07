/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'staysafe-blue': '#3B82F6',
        'staysafe-dark': '#000000',
        'staysafe-gray': '#1A1A1A',
      },
      fontFamily: {
        'logo': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

