/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#0f172a",
          surf: "#fffaf3",
          coral: "#f97316",
          teal: "#0f766e",
          haze: "#f1f5f9"
        }
      },
      boxShadow: {
        float: "0 20px 40px -24px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: []
};
