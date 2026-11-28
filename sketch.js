const r = require("raylib");
const { boxes } = require("./boxes");

const selectRandomBox = function (boxes) {
  const index = Math.floor(Math.random() * boxes.length);
  return boxes[index];
};

const setup = function () {
  const screen = {
    width: 800,
    height: 500,
    fps: 50,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Simon Says");
  r.SetTargetFPS(screen.fps);

  const selectedBox = selectRandomBox(boxes);
  console.log("Selected:", selectedBox.name);

  return { screen, boxes, selectedBox };
};

const checkCollision = function (rect, mousePosition) {
  return (
    mousePosition.x >= rect.x &&
    mousePosition.x <= rect.x + rect.width &&
    mousePosition.y >= rect.y &&
    mousePosition.y <= rect.y + rect.height
  );
};

const hilightBox = function (box) {
  r.DrawRectangleRec(box.rect, box.hilightColor);
};

const disClickedColor = function (boxes) {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const mousePosition = r.GetMousePosition();

    for (const box of boxes) {
      if (checkCollision(box.rect, mousePosition)) {
        console.log("You clicked:", box.name);
      }
    }
  }
};

const update = function (world) {
  disClickedColor(world.boxes);
};

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (const box of world.boxes) {
    r.DrawRectangleRec(box.rect, box.color);
  }

  hilightBox(world.selectedBox);

  r.EndDrawing();
};

const running = function () {
  return !r.WindowShouldClose();
};

const teardown = function () {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
