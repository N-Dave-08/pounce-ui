const plugin = require("tailwindcss/plugin");
const base = require("./base");
const buttons = require("./buttons");
const dropdowns = require("./dropdowns");
const cards = require("./cards");

module.exports = plugin(function ({ addComponents, addBase }) {
  addBase(base);
  addComponents({
    ...buttons,
    ...dropdowns,
    ...cards,
  });
});
