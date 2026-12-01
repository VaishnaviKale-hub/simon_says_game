const r = require("raylib");
const { boxes } = require("./boxes");
const {
  startScreen,
  show,
  pause,
  handleInput,
  handleResult,
} = require("./state_handlers");
const { drawUi } = require("./game_ui");

const setup = function () {
  const screen = {
    width: 600,
    height: 700,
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
    clickDuration: 0.3,
    resultDuration: 1,
  };

  const startButton = { x: 230, y: 530, width: 150, height: 70 };

  const gameState = {
    startScreen: "start screen", //underscore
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
      handleInput(game, gameState, boxes);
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
