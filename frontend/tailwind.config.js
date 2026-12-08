/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brandBlue: '#123B68',
        brandGreen: '#27834A',
        skyBlue: '#8FB8C9',
        brandDark: '#0B2948',
        lightGray: '#F7F9FB',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 40px rgba(18, 59, 104, 0.12)',
      },
    },
  },
  plugins: [],
};
