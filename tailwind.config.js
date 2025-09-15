/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: { card: "0 10px 30px rgba(2, 6, 23, 0.08)" },
      fontFamily: { display: ['Inter', 'ui-sans-serif', 'system-ui'] }
    },
  },
  plugins: []
}
