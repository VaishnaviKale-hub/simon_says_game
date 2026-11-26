const r = require("raylib");

const boxes = [
  {
    color: r.RED,
    name: "RED",
    rect: { x: 200, y: 100, width: 150, height: 150 },
  },
  {
    color: r.GREEN,
    name: "GREEN",
    rect: { x: 450, y: 100, width: 150, height: 150 },
  },
  {
    color: r.BLUE,
    name: "BLUE",
    rect: { x: 200, y: 300, width: 150, height: 150 },
  },
  {
    color: r.YELLOW,
    name: "YELLOW",
    rect: { x: 450, y: 300, width: 150, height: 150 },
  },
];

module.exports = { boxes };