const r = require("raylib");
const {
  isShowingSequence,
  isTakingInput,
  shouldShowResult,
  shouldStartNewGame,
} = require("./state_handlers");

const highlightBox = function (box) {
  r.DrawRectangleRounded(box.newRect, 0.5, 2, box.highlight);
};

const drawUi = function (world) {
  const { boxes, gameState, startButton, game } = world;

  r.DrawText("SIMON SAYS", 200, 20, 35, r.BLACK);
  r.DrawText("Remember the sequence!", 220, 60, 16, r.GRAY);
  r.DrawText(`SCORE`, 35, 28, 14, r.GRAY);
  r.DrawText(`${game.score}`, 85, 25, 25, r.BLACK);

  for (const box of boxes) {
    r.DrawRectangleRounded(box.rect, 0.5, 2, box.color);
  }

  if (isShowingSequence(gameState)) {
    highlightBox(game.sequence[game.sequenceIndex]);
  }

  if (isTakingInput(game)) {
    highlightBox(game.clickedBox);
  }

  if (shouldStartNewGame(gameState)) {
    r.DrawRectangleRounded(startButton, 0.5, 10, r.GRAY);
    r.DrawText("START", 250, 550, 30, r.WHITE);
  }

  if (shouldShowResult(gameState)) {
    if (game.result) {
      r.DrawText("CORRECT!", 230, 290, 30, r.GREEN);
    } else {
      r.DrawText("WRONG!", 250, 290, 30, r.RED);
      r.DrawText(`SCORE: ${game.score}`, 350, 300, 20, r.BLACK);
    }
  }
};

module.exports = {
  drawUi,
};
