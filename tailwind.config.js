/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        mist: '#f5f7f8',
        sage: '#8fb8a3',
        slateblue: '#51657f',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(23, 32, 51, 0.08)',
      },
    },
  },
  plugins: [],
};
