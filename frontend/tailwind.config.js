/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brandBlue: '#0757C8',
        brandGreen: '#3E9B45',
        skyBlue: '#18A4ED',
        brandDark: '#073B91',
        lightGray: '#F2F7FC',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 40px rgba(7, 87, 200, 0.12)',
      },
    },
  },
  plugins: [],
};
