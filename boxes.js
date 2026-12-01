const r = require("raylib");
r.InitAudioDevice();

const boxes = [
  {
    color: r.MAROON,
    highlight: r.RED,
    name: "RED",
    newRect: { x: 120, y: 120, width: 170, height: 170 },
    rect: { x: 130, y: 130, width: 150, height: 150 },
    sound: r.LoadSound("sounds/red.wav"),
  },
  {
    color: r.DARKGREEN,
    highlight: r.LIME,
    name: "GREEN",
    newRect: { x: 320, y: 120, width: 170, height: 170 },
    rect: { x: 330, y: 130, width: 150, height: 150 },
    sound: r.LoadSound("sounds/green.wav"),
  },
  {
    color: r.DARKBLUE,
    highlight: r.BLUE,
    name: "BLUE",
    newRect: { x: 120, y: 320, width: 170, height: 170 },
    rect: { x: 130, y: 330, width: 150, height: 150 },
    sound: r.LoadSound("sounds/blue.wav"),
  },
  {
    color: r.GOLD,
    highlight: r.YELLOW,
    name: "YELLOW",
    newRect: { x: 320, y: 320, width: 170, height: 170 },
    rect: { x: 330, y: 330, width: 150, height: 150 },
    sound: r.LoadSound("sounds/yellow.wav"),
  },
];

module.exports = { boxes };
