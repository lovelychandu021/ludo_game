const r = require("raylib");

const screen = {
  width: 800,
  height: 600,
};

r.InitWindow(screen.width, screen.height, "Classic Ludo Game");
r.SetTargetFPS(60);
r.SetTraceLogLevel(r.LOG_NONE);

const cellSize = 32;
const boardSize = 15;
const boardX = 160;
const boardY = 60;
const homeSize = 6 * cellSize;
const diceX = 675;
const diceY = 250;
const diceSize = 100;
let diceValue = 1;

function drawCell(row, col, color) {
  const x = boardX + col * cellSize;
  const y = boardY + row * cellSize;
  r.DrawRectangle(x, y, cellSize, cellSize, color);
}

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

function drawHomeLanes() {
  for (let col = 1; col <= 5; col++) {
    drawCell(7, col, r.RED);
  }

  for (let row = 1; row <= 5; row++) {
    drawCell(row, 7, r.GREEN);
  }

  for (let col = 9; col <= 13; col++) {
    drawCell(7, col, r.BLUE);
  }

  for (let row = 9; row <= 13; row++) {
    drawCell(row, 7, r.YELLOW);
  }
}

const players = [
  { color: r.RED, homeRow: 0, homeCol: 0 },
  { color: r.GREEN, homeRow: 0, homeCol: 9 },
  { color: r.YELLOW, homeRow: 9, homeCol: 0 },
  { color: r.BLUE, homeRow: 9, homeCol: 9 },
];

function drawTokens() {
  for (let player of players) {
    const x = boardX + player.homeCol * cellSize;
    const y = boardY + player.homeRow * cellSize;

    const positions = [
      [64, 64],
      [128, 64],
      [64, 128],
      [128, 128],
    ];

    for (let position of positions) {
      r.DrawCircle(x + position[0], y + position[1], 15, player.color);
    }
  }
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

const pipPositions = {
  1: [[50, 50]],
  2: [
    [25, 25],
    [75, 75],
  ],
  3: [
    [25, 25],
    [50, 50],
    [75, 75],
  ],
  4: [
    [25, 25],
    [75, 25],
    [25, 75],
    [75, 75],
  ],
  5: [
    [25, 25],
    [75, 25],
    [50, 50],
    [25, 75],
    [75, 75],
  ],
  6: [
    [25, 25],
    [75, 25],
    [25, 50],
    [75, 50],
    [25, 75],
    [75, 75],
  ],
};

function drawDice() {
  r.DrawRectangleLines(diceX, diceY, diceSize, diceSize, r.BLACK);
  for (let position of pipPositions[diceValue]) {
    r.DrawCircle(diceX + position[0], diceY + position[1], 10, r.BLACK);
  }
}

function updateDice() {
  if (r.IsKeyPressed(r.KEY_SPACE)) {
    diceValue = Math.floor(Math.random() * 6) + 1;
  }
}

while (!r.WindowShouldClose()) {
  updateDice();
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  drawHome(0, 0, r.RED);
  drawHome(0, 9, r.GREEN);
  drawHome(9, 0, r.YELLOW);
  drawHome(9, 9, r.BLUE);
  drawCell(6, 1, r.RED);
  drawCell(1, 8, r.GREEN);
  drawCell(8, 13, r.BLUE);
  drawCell(13, 6, r.YELLOW);
  drawHomeLanes();
  drawGrid();
  r.DrawRectangle(
    160 + 6 * cellSize,
    60 + 6 * cellSize,
    3 * cellSize,
    3 * cellSize,
    r.GOLD,
  );
  r.DrawLine(
    160 + 6 * cellSize,
    60 + 6 * cellSize,
    160 + 9 * cellSize,
    60 + 9 * cellSize,
    r.BLACK,
  );
  r.DrawLine(
    160 + 9 * cellSize,
    60 + 6 * cellSize,
    160 + 6 * cellSize,
    60 + 9 * cellSize,
    r.BLACK,
  );
  drawTokens();
  drawDice();
  r.DrawText("LUDO", 310, 15, 25, r.BLACK);
  r.EndDrawing();
}

r.CloseWindow();
