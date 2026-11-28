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
  r.DrawRectangleRounded(box.newRect, 0.5, 2, box.highlight);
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
        console.log("You clicked:", box.name);
        return box;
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
    y: 445,
    width: 150,
    height: 50,
  };

  const gameState = {
    startScreen: "start screen",
    showing: "showing",
    pause: "pause",
    waiting_for_input: "waiting_for_input",
    result: "result",
  };

  gameState.current = gameState.startScreen;

  return {
    screen,
    boxes,
    startButton,
    gameState,

    sequence: [],
    sequenceIndex: 0,

    playerIndex: 0,

    score: 0,

    clickedBox: null,
    clickHighlightStartTime: 0,

    result: null,

    stateStartTime: 0,
  };
};

const update = function (world) {
  const { boxes, gameState, startButton } = world;

  switch (gameState.current) {
    case gameState.startScreen:
      if (isStartButtonClicked(startButton)) {
        world.sequence.push(selectRandomBox(boxes));

        world.sequenceIndex = 0;
        world.playerIndex = 0;
        world.score = 0;
        world.clickedBox = null;
        world.result = null;

        gameState.current = gameState.showing;
        world.stateStartTime = r.GetTime();
      }
      break;

    case gameState.showing:
      if (r.GetTime() - world.stateStartTime >= 0.5) {
        gameState.current = gameState.pause;
        world.stateStartTime = r.GetTime();
      }
      break;

    case gameState.pause:
      if (r.GetTime() - world.stateStartTime >= 0.2) {
        if (world.sequenceIndex < world.sequence.length - 1) {
          world.sequenceIndex++;

          gameState.current = gameState.showing;
          world.stateStartTime = r.GetTime();
        } else {
          gameState.current = gameState.waiting_for_input;
        }
      }
      break;

    case gameState.waiting_for_input: {
      const clickedBox = getClickedBox(world.boxes);

      if (clickedBox !== null) {
        world.clickedBox = clickedBox;
        world.clickHighlightStartTime = r.GetTime();

        const expectedBox = world.sequence[world.playerIndex];

        world.result = getResult(clickedBox.name, expectedBox.name);

        if (!world.result) {
          gameState.current = gameState.result;
          world.stateStartTime = r.GetTime();
        } else {
          world.playerIndex++;

          if (world.playerIndex === world.sequence.length) {
            world.score++;

            gameState.current = gameState.result;
            world.stateStartTime = r.GetTime();
          }
        }
      }

      break;
    }

    case gameState.result:
      if (r.GetTime() - world.stateStartTime >= 1) {
        if (world.result) {
          world.sequence.push(selectRandomBox(boxes));

          world.sequenceIndex = 0;
          world.playerIndex = 0;
          world.clickedBox = null;

          gameState.current = gameState.showing;
          world.stateStartTime = r.GetTime();
        } else {
          world.sequence = [];
          world.sequenceIndex = 0;
          world.playerIndex = 0;
          world.score = 0;
          world.clickedBox = null;
          world.result = null;

          gameState.current = gameState.startScreen;
        }
      }

      break;
  }
};

const draw = function (world) {
  const { boxes, gameState, startButton } = world;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  //title
  r.DrawText("SIMON SAYS", 300, 20, 35, r.BLACK);

  r.DrawText("Remember the sequence!", 320, 60, 16, r.GRAY);

  // score
  r.DrawText(`SCORE`, 35, 28, 14, r.GRAY);

  r.DrawText(`${world.score}`, 85, 25, 25, r.BLACK);

  //game boxes
  for (const box of boxes) {
    // r.DrawRectangleRec(box.rect, box.color);
    r.DrawRectangleRounded(box.rect, 0.5, 2, box.color);
  }

  //hilight sequence
  if (gameState.current === gameState.showing) {
    highlightBox(world.sequence[world.sequenceIndex]);
  }

  //hilight user click
  if (
    world.clickedBox !== null &&
    r.GetTime() - world.clickHighlightStartTime < 0.2
  ) {
    highlightBox(world.clickedBox);
  }

  //start button
  if (gameState.current === gameState.startScreen) {
    r.DrawRectangleRounded(startButton, 0.3, 10, r.GRAY);

    r.DrawText("START", 370, 460, 20, r.WHITE);
  }

  //result
  if (gameState.current === gameState.result) {
    if (world.result) {
      r.DrawText("CORRECT!", 320, 260, 30, r.GREEN);
    } else {
      r.DrawText("WRONG!", 320, 260, 30, r.RED);
    }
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
