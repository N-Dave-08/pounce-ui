/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Content tells Tailwind which files to scan for class names
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Useful if you add JS components later
  ],

  theme: {
    extend: {
      // You can add default theme overrides here if your
      // UI library requires specific brand colors or fonts.
    },
  },

  // 2. This is where your UI library is "activated"
  plugins: [require("./plugin.js")],
};
