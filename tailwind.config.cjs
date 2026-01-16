/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        salon: {
          rose: '#f9e3e8',
          blush: '#fbd3d9',
          plum: '#5a3b5d',
          gold: '#f2c078'
        }
      },
      fontFamily: {
        display: ['system-ui', 'sans-serif'],
        body: ['system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

