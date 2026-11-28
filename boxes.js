const r = require("raylib");

const boxes = [
  {
    color: r.MAROON,
    highlight: r.RED,
    name: "RED",
    newRect: { x: 190, y: 90, width: 170, height: 170 },
    rect: { x: 200, y: 100, width: 150, height: 150 },
  },
  {
    color: r.DARKGREEN,
    highlight: r.LIME,
    name: "GREEN",
    newRect: { x: 440, y: 90, width: 170, height: 170 },
    rect: { x: 450, y: 100, width: 150, height: 150 },
  },
  {
    color: r.DARKBLUE,
    highlight: r.BLUE,
    name: "BLUE",
    newRect: { x: 190, y: 290, width: 170, height: 170 },
    rect: { x: 200, y: 300, width: 150, height: 150 },
  },
  {
    color: r.GOLD,
    highlight: r.YELLOW,
    name: "YELLOW",
    newRect: { x: 440, y: 290, width: 170, height: 170 },
    rect: { x: 450, y: 300, width: 150, height: 150 },
  },
];

module.exports = { boxes };
