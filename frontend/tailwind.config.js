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
          50: '#f0f4f9',
          100: '#e0e8f2',
          400: '#4a5f8f',
          500: '#1a3a52',
          600: '#162f43',
          700: '#0f2436',
        },
        secondary: {
          50: '#f9f7f4',
          500: '#2d2d2d',
          600: '#1a1a1a',
        },
        accent: '#d4a574',
        accentLight: '#e8c9a0',
        accentDark: '#b8956a',
        warning: '#FFA500',
        success: '#10B981',
        error: '#EF4444',
        cream: '#f5f3f0',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
