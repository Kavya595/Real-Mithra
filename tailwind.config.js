/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            50: '#f0f7fe',
            100: '#e1effb',
            200: '#bae0f7',
            300: '#7ec4f0',
            400: '#3ba3e4',
            500: '#1485ce',
            600: '#02629b', // Main logo blue
            700: '#014f7e',
            800: '#03446b',
            900: '#063a5a',
            950: '#04253c',
          },
          green: {
            50: '#f4faea',
            100: '#e6f5d1',
            200: '#ceeca8',
            300: '#afdd74',
            400: '#90ca45',
            500: '#76bc21', // Main logo green
            600: '#5c9916',
            700: '#467614',
            800: '#395e14',
            900: '#315015',
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'brand': '0 10px 25px -5px rgba(2, 98, 155, 0.15), 0 8px 10px -6px rgba(2, 98, 155, 0.1)',
        'brand-glow': '0 0 20px rgba(118, 188, 33, 0.35)',
        'card-hover': '0 20px 30px -10px rgba(2, 98, 155, 0.2)',
      }
    },
  },
  plugins: [],
}
