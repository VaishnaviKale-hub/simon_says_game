const r = require("raylib");
const { boxes } = require("./boxes");
const { drawUi } = require("./game_ui");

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

  const game = {
    sequence: [],
    sequenceIndex: 0,
    playerIndex: 0,
    score: 0,
    clickedBox: null,
    clickHighlightStartTime: 0,
    result: null,
    stateStartTime: 0,
    clickDuration: 0.5,
    resultDuration: 1,
  };

  const startButton = { x: 325, y: 445, width: 150, height: 50 };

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
    game,
  };
};

const startTimer = function (game) {
  game.stateStartTime = r.GetTime();
};

const resetGame = function (game) {
  game.sequence = [];
  game.sequenceIndex = 0;
  game.playerIndex = 0;
  game.clickedBox = null;
  game.score = 0;
  game.result = null;
};

const startNewLevel = function (game) {
  game.sequenceIndex = 0;
  game.playerIndex = 0;
  game.clickedBox = null;
};

const startScreen = function (game, gameState, startButton) {
  if (isStartButtonClicked(startButton)) {
    resetGame(game);

    game.sequence.push(selectRandomBox(boxes));

    gameState.current = gameState.showing;
    startTimer(game);
  }
};

const isLevelCompleted = function (playerIndex, sequence) {
  return playerIndex === sequence.length;
};

const takeInput = function (game, gameState, boxes) {
  const clickedBox = getClickedBox(boxes);

  if (clickedBox !== null) {
    game.clickedBox = clickedBox;
    game.clickHighlightStartTime = r.GetTime();

    const expectedBox = game.sequence[game.playerIndex];

    game.result = getResult(clickedBox, expectedBox);

    if (!game.result) {
      gameState.current = gameState.result;
      startTimer(game);
    } else {
      game.playerIndex++;

      if (isLevelCompleted(game.playerIndex, game.sequence)) {
        game.score++;
        gameState.current = gameState.result;
        startTimer(game);
      }
    }
  }
};

const handleResult = function (game, gameState, boxes) {
  if (hasTimePasses(game.stateStartTime, game.resultDuration)) {
    if (game.result) {
      game.sequence.push(selectRandomBox(boxes));

      startNewLevel(game);

      gameState.current = gameState.showing;
      startTimer(game);
    } else {
      resetGame(game);
      gameState.current = gameState.startScreen;
    }
  }
};

const hasTimePasses = function (stateStartTime, duration) {
  return r.GetTime() - stateStartTime >= duration;
};

const show = function (game, gameState) {
  if (hasTimePasses(game.stateStartTime, game.clickDuration)) {
    gameState.current = gameState.pause;
    startTimer(game);
  }
};

const pause = function (game, gameState) {
  if (hasTimePasses(game.stateStartTime, game.clickDuration)) {
    if (game.sequenceIndex < game.sequence.length - 1) {
      game.sequenceIndex++;

      gameState.current = gameState.showing;
      startTimer(game);
    } else {
      gameState.current = gameState.waiting_for_input;
    }
  }
};

const update = function (world) {
  const { boxes, gameState, startButton, game } = world;

  switch (gameState.current) {
    case gameState.startScreen:
      startScreen(game, gameState, startButton);
      break;

    case gameState.showing:
      show(game, gameState);
      break;

    case gameState.pause:
      pause(game, gameState);
      break;

    case gameState.waiting_for_input: {
      takeInput(game, gameState, boxes);
      break;
    }

    case gameState.result:
      handleResult(game, gameState, boxes);
      break;
  }
};

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  drawUi(world);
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
