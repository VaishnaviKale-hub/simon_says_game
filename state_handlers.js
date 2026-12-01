const r = require("raylib");
const { boxes } = require("./boxes");
const { isStartButtonClicked, getClickedBox } = require("./input");
const {
  selectRandomBox,
  getResult,
  isLevelCompleted,
} = require("./game_logic");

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

const playBoxSound = function (box) {
  r.PlaySound(box.sound);
};

const startShowing = function (game, gameState) {
  gameState.current = gameState.showing;

  const currentBox = game.sequence[game.sequenceIndex];

  playBoxSound(currentBox);
  startTimer(game);
};

const isShowingSequence = function (gameState) {
  return gameState.current === gameState.showing;
};

const isTakingInput = function (game) {
  return (
    game.clickedBox !== null &&
    r.GetTime() - game.clickHighlightStartTime < game.clickDuration
  );
};

const shouldStartNewGame = function (gameState) {
  return gameState.current === gameState.startScreen;
};

const shouldShowResult = function (gameState) {
  return gameState.current === gameState.result;
};

const startScreen = function (game, gameState, startButton) {
  if (isStartButtonClicked(startButton)) {
    resetGame(game);

    game.sequence.push(selectRandomBox(boxes));

    startShowing(game, gameState);
  }
};

const hasTimePassed = function (stateStartTime, duration) {
  return r.GetTime() - stateStartTime >= duration;
};

const show = function (game, gameState) {
  if (hasTimePassed(game.stateStartTime, game.clickDuration)) {
    gameState.current = gameState.pause;
    startTimer(game);
  }
};

const pause = function (game, gameState) {
  if (hasTimePassed(game.stateStartTime, game.clickDuration)) {
    if (game.sequenceIndex < game.sequence.length - 1) {
      game.sequenceIndex++;

      startShowing(game, gameState);
    } else {
      gameState.current = gameState.waiting_for_input;
    }
  }
};

const handleWrongAnswer = function (game, gameState) {
  gameState.current = gameState.result;
  startTimer(game);
};

const handleCorrectAnswer = function (game, gameState) {
  game.playerIndex++;

  if (isLevelCompleted(game.playerIndex, game.sequence)) {
    game.score++;
    gameState.current = gameState.result;
    startTimer(game);
  }
};

const handleInput = function (game, gameState, boxes) {
  const clickedBox = getClickedBox(boxes);

  if (clickedBox !== null) {
    game.clickedBox = clickedBox;
    game.clickHighlightStartTime = r.GetTime();

    const expectedBox = game.sequence[game.playerIndex];

    game.result = getResult(clickedBox, expectedBox);

    if (!game.result) {
      handleWrongAnswer(game, gameState);
    } else {
      handleCorrectAnswer(game, gameState);
    }
  }
};

const handleResult = function (game, gameState, boxes) {
  if (hasTimePassed(game.stateStartTime, game.resultDuration)) {
    if (game.result) {
      game.sequence.push(selectRandomBox(boxes));

      startNewLevel(game);
      startShowing(game, gameState);
    } else {
      resetGame(game);
      gameState.current = gameState.startScreen;
    }
  }
};

module.exports = {
  startScreen,
  show,
  pause,
  handleInput,
  handleResult,
  hasTimePassed,
  isShowingSequence,
  isTakingInput,
  shouldStartNewGame,
  shouldShowResult,
};
