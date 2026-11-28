const r = require("raylib");

const boxes = [
  {
    color: r.MAROON,
    highlight: r.RED,
    name: "RED",
    rect: { x: 200, y: 100, width: 150, height: 150 },
  },
  {
    color: r.DARKGREEN,
    highlight: r.LIME,
    name: "GREEN",
    rect: { x: 450, y: 100, width: 150, height: 150 },
  },
  {
    color: r.DARKBLUE,
    highlight: r.BLUE,
    name: "BLUE",
    rect: { x: 200, y: 300, width: 150, height: 150 },
  },
  {
    color: r.GOLD,
    highlight: r.YELLOW,
    name: "YELLOW",
    rect: { x: 450, y: 300, width: 150, height: 150 },
  },
];

module.exports = { boxes };
