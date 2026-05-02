/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Scanning paths for your projects (like WatchTrackr or freelance work)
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

  // 2. Activation of your modular UI library
  // This points to the index.js that consolidates base, buttons, dropdowns, and cards.
  plugins: [require("./src/styles/pounce-ui/index.js")],
};
