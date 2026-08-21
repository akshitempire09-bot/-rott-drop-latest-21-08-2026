/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Unbounded', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
      },
      colors: {
        rott: {
          purple: '#9D00FF',
          violet: '#7A00CC',
          black: '#000000',
          surface: '#0A0A0A',
          card: '#101010',
        },
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(157, 0, 255, 0.35)',
        glow: '0 0 40px rgba(157, 0, 255, 0.45)',
        'glow-lg': '0 0 80px rgba(157, 0, 255, 0.5)',
      },
    },
  },
  plugins: [],
}
