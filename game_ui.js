const r = require("raylib");

const highlightBox = function (box) {
  r.DrawRectangleRounded(box.newRect, 0.5, 2, box.highlight);
};

const drawUi = function (world) {
  const { boxes, gameState, startButton, game } = world;

  //title
  r.DrawText("SIMON SAYS", 300, 20, 35, r.BLACK);

  r.DrawText("Remember the sequence!", 320, 60, 16, r.GRAY);

  // game.score
  r.DrawText(`SCORE`, 35, 28, 14, r.GRAY);

  r.DrawText(`${game.score}`, 85, 25, 25, r.BLACK);

  //game boxes
  for (const box of boxes) {
    // r.DrawRectangleRec(box.rect, box.color);
    r.DrawRectangleRounded(box.rect, 0.5, 2, box.color);
  }

  //highlight sequence
  if (gameState.current === gameState.showing) {
    highlightBox(game.sequence[game.sequenceIndex]);
  }

  //hilight user click
  if (
    game.clickedBox !== null &&
    r.GetTime() - game.clickHighlightStartTime < game.clickDuration
  ) {
    highlightBox(game.clickedBox);
  }

  //start button
  if (gameState.current === gameState.startScreen) {
    r.DrawRectangleRounded(startButton, 0.3, 10, r.GRAY);
    r.DrawText("START", 370, 460, 20, r.WHITE);
  }

  //result
  if (gameState.current === gameState.result) {
    if (game.result) {
      r.DrawText("CORRECT!", 320, 260, 30, r.GREEN);
    } else {
      r.DrawText("WRONG!", 350, 260, 30, r.RED);
      r.DrawText(`SCORE: ${game.score}`, 350, 300, 20, r.BLACK);
    }
  }
};

module.exports = {
  drawUi,
};
