/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: "#E0F2FE",  // очень светлый голубой (фон)
          DEFAULT: "#38BDF8", // основной голубой
          dark: "#0EA5E9",   // насыщенный голубой (акцент)
        },
        neutral: {
          light: "#F8FAFC", // светлый фон карточек
          dark: "#1E293B",  // тёмный текст
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        card: "0 4px 12px rgba(0, 0, 0, 0.05)",
      }
    },
  },
  plugins: [],
}
