/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Logo colors: 60% dark blue, 30% accent (yellow/red/light blue), 10% white
        primary: {
          DEFAULT: '#1e3a5f', // Dark blue - 60%
          dark: '#0f1f35',
          light: '#2d4a6f',
        },
        accent: {
          yellow: '#fbbf24', // Yellow from logo
          red: '#ef4444', // Red from logo
          blue: '#60a5fa', // Light blue from logo
        },
      },
    },
  },
  plugins: [],
};
