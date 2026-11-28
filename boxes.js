const r = require("raylib");

const boxes = [
  {
    color: r.MAROON,
    hilightColor: r.WHITE,
    name: "RED",
    rect: { x: 200, y: 100, width: 150, height: 150 },
  },
  {
    color: r.DARKGREEN,
    hilightColor: r.WHITE,
    name: "GREEN",
    rect: { x: 450, y: 100, width: 150, height: 150 },
  },
  {
    color: r.DARKBLUE,
    hilightColor: r.WHITE,
    name: "BLUE",
    rect: { x: 200, y: 300, width: 150, height: 150 },
  },
  {
    color: r.GOLD,
    hilightColor: r.WHITE,
    name: "YELLOW",
    rect: { x: 450, y: 300, width: 150, height: 150 },
  },
];

module.exports = { boxes };
