/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light Theme
        primary: '#008dd2',
        'primary-light': '#3ba5db',
        'primary-alt': '#048cd4',
        accent: '#0490a8',
        background: '#cce7f5',
        surface: '#86c4ea',
        'surface-light': '#7bc4e4',
        'text-primary': '#2c2c2c',

        // Dark Theme
        'dark-background': '#2c2c2c',
        'dark-surface': '#0490a8',
        'dark-primary': '#86c4ea',
        'dark-accent': '#3ba5db',
        'dark-text': '#cce7f5',
      },
    },
  },
  plugins: [],
  
}

