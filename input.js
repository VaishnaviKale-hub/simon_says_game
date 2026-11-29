const r = require("raylib");
const { checkCollision } = require("./game_logic");

const isStartButtonClicked = function (startButton) {
  const mousePosition = r.GetMousePosition();

  return (
    r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT) &&
    checkCollision(startButton, mousePosition)
  );
};

const getClickedBox = function (boxes) {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const mousePosition = r.GetMousePosition();

    for (const box of boxes) {
      if (checkCollision(box.rect, mousePosition)) {
        r.PlaySound(box.sound);
        console.log("You clicked:", box.name);
        return box;
      }
    }
  }

  return null;
};
module.exports = { isStartButtonClicked, getClickedBox };
