const r = require("raylib");

const cellSize = 32;
const boardSize = 15;
const boardX = 160;
const boardY = 60;
const homeSize = 6 * cellSize;

function drawHome(row, col, color) {
  const x = boardX + col * cellSize;
  const y = boardY + row * cellSize;

  r.DrawRectangle(x, y, homeSize, homeSize, color);

  r.DrawRectangle(
    x + cellSize,
    y + cellSize,
    4 * cellSize,
    4 * cellSize,
    r.WHITE,
  );
}

function drawGrid() {
  for (let row = 0; row < boardSize; row++) {
    for (let col = 0; col < boardSize; col++) {
      const x = boardX + col * cellSize;
      const y = boardY + row * cellSize;

      r.DrawRectangleLines(x, y, cellSize, cellSize, r.BLACK);
    }
  }
}

function drawCell(row, col, color) {
  const x = boardX + col * cellSize;
  const y = boardY + row * cellSize;

  r.DrawRectangle(x, y, cellSize, cellSize, color);
}

function drawHomeLanes() {
  // Red lane
  drawCell(6, 1, r.RED);

  for (let col = 1; col <= 5; col++) {
    drawCell(7, col, r.RED);
  }

  // Green lane
  drawCell(1, 8, r.GREEN);

  for (let row = 1; row <= 5; row++) {
    drawCell(row, 7, r.GREEN);
  }

  // Blue lane
  drawCell(8, 13, r.BLUE);

  for (let col = 9; col <= 13; col++) {
    drawCell(7, col, r.BLUE);
  }

  // Yellow lane
  drawCell(13, 6, r.YELLOW);

  for (let row = 9; row <= 13; row++) {
    drawCell(row, 7, r.YELLOW);
  }
}

function drawCentre() {
  const centreX = boardX + 6 * cellSize;
  const centreY = boardY + 6 * cellSize;
  const centreSize = 3 * cellSize;

  r.DrawRectangle(centreX, centreY, centreSize, centreSize, r.GOLD);

  r.DrawLine(
    centreX,
    centreY,
    centreX + centreSize,
    centreY + centreSize,
    r.BLACK,
  );

  r.DrawLine(
    centreX + centreSize,
    centreY,
    centreX,
    centreY + centreSize,
    r.BLACK,
  );
}

function drawHomes() {
  drawHome(0, 0, r.RED);
  drawHome(0, 9, r.GREEN);
  drawHome(9, 0, r.YELLOW);
  drawHome(9, 9, r.BLUE);
}

module.exports = {
  drawHomes,
  drawHomeLanes,
  drawCell,
  drawGrid,
  drawCentre,
};
