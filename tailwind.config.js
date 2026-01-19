/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#cd8032',
        'primary-hover': '#b06d29',
        'background-light': '#f7f7f7',
        'background-dark': '#121212',
        'surface': '#1A1A1A',
        'surface-highlight': '#2A2A2A',
        'surface-dark': '#1A1A1A',
        'surface-border': '#333333',
        'text-main': '#FFFFFF',
        'text-muted': '#E0E0E0',
      },
      fontFamily: {
        'display': ['Inter', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      borderRadius: {
        'DEFAULT': '0.5rem',
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        'full': '9999px'
      },
      boxShadow: {
        'glow': '0 0 20px -5px rgba(205, 128, 50, 0.15)',
      }
    },
  },
  plugins: [],
}
