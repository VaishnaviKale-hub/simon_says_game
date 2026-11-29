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

const isLevelCompleted = function (playerIndex, sequence) {
  return playerIndex === sequence.length;
};

const getResult = function (clicked, expected) {
  return clicked === expected;
};

module.exports = {
  selectRandomBox,
  checkCollision,
  isLevelCompleted,
  getResult,
};
