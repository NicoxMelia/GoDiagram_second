/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        surface: "#FFFFFF",
        primary: "#2563EB",
        success: "#16A34A",
        warning: "#F59E0B",
        danger: "#DC2626",
        purple: "#7C3AED",
        orange: "#F97316",
        border: "#E5E7EB",
        text: "#111827",
      },
      borderRadius: {
        card: "20px",
      },
      boxShadow: {
        card: "0 8px 24px rgba(15,23,42,0.08)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        8.5: "34px",
      },
    },
  },
  plugins: [],
};
