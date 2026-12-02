/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        primary: "#EA580C",
        secondary: "#D97706",
        cream: {
          50: "#FDFBF7",
          100: "#FAF5EC",
          200: "#F3EAD8",
          300: "#E6D7C3",
          400: "#D4BEA2",
        },
        ember: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
        },
        obsidian: {
          950: "#0F0E0D",
          900: "#171513",
          850: "#1F1C19",
          800: "#27231F",
          700: "#36312C",
          600: "#4A433C",
        },
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(28, 25, 23, 0.05), 0 8px 24px -8px rgba(124, 45, 18, 0.08)",
        "editorial-lg": "0 4px 12px rgba(28, 25, 23, 0.06), 0 20px 44px -16px rgba(124, 45, 18, 0.12)",
      },
    },
  },
  plugins: [],
};
