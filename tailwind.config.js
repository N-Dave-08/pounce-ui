/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        danger: "var(--pounce-danger)",
        primary: "var(--pounce-primary)",
        secondary: "var(--pounce-secondary)",
        accent: "var(--pounce-accent)",
        info: "var(--pounce-info)",
        success: "var(--pounce-success)",
        warning: "var(--pounce-warning)",
      },
    },
  },

  plugins: [require("./src/styles/pounce-ui/index.js")],
};
