const r = require("raylib");
const { boxes } = require("./boxes");

const selectRandomBox = function (boxes) {
  const index = Math.floor(Math.random() * boxes.length);
  return boxes[index];
};

const checkCollision = function (rect, mousePosition) {
  return (
    mousePosition.x >= rect.x &&
    mousePosition.x <= rect.x + rect.width &&
    mousePosition.y >= rect.y &&
    mousePosition.y <= rect.y + rect.height
  );
};

const highlightBox = function (box) {
  r.DrawRectangleRec(box.newRect, box.highlight);
};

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
        highlightBox(box);
        console.log("You clicked:", box.name);
        return box.name;
      }
    }
  }

  return null;
};

const getResult = function (clicked, expected) {
  return clicked === expected;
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

  const startButton = {
    x: 325,
    y: 400,
    width: 150,
    height: 50,
  };

  const gameState = {
    startScreen: "start screen",
    showing: "showing",
    waiting_for_input: "waiting_for_input",
    result: "result",
  };

  gameState.current = gameState.startScreen;

  return {
    screen,
    boxes,
    startButton,
    gameState,
    selectedBox: null,
    clickedBox: null,
    stateStartTime: 0,
  };
};

const update = function (world) {
  const { boxes, gameState, startButton } = world;

  switch (gameState.current) {
    case gameState.startScreen:
      if (isStartButtonClicked(startButton)) {
        world.selectedBox = selectRandomBox(boxes);
        gameState.current = gameState.showing;
        world.stateStartTime = r.GetTime();
      }
      break;

    case gameState.showing:
      if (r.GetTime() - world.stateStartTime >= 0.5) {
        gameState.current = gameState.waiting_for_input;
      }
      break;

    case gameState.waiting_for_input:
      world.clickedBox = getClickedBox(world.boxes);

      if (world.clickedBox !== null) {
        gameState.current = gameState.result;
      }
      break;

    case gameState.result:
      const result = getResult(world.clickedBox, world.selectedBox.name);

      console.log("Result:", result);

      gameState.current = gameState.startScreen;
      break;
  }
};

const draw = function (world) {
  const { boxes, gameState, startButton } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (const box of boxes) {
    r.DrawRectangleRec(box.rect, box.color);
  }

  if (gameState.current === gameState.showing) {
    highlightBox(world.selectedBox);
  }

  if (gameState.current === gameState.startScreen) {
    r.DrawRectangleRec(startButton, r.GRAY);
    r.DrawText("START", 370, 415, 20, r.WHITE);
  }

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
