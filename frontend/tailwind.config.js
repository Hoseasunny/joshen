/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brandBlue: '#102F50',
        brandGreen: '#286B49',
        skyBlue: '#315B7D',
        brandDark: '#091F36',
        lightGray: '#F1F4F6',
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
