const r = require("raylib");

const cellSize = 32;
const board = {
  x: 160,
  y: 60,
};

const players = [
  { color: r.RED, homeRow: 0, homeCol: 0 },
  { color: r.GREEN, homeRow: 0, homeCol: 9 },
  { color: r.YELLOW, homeRow: 9, homeCol: 0 },
  { color: r.BLUE, homeRow: 9, homeCol: 9 },
];

function drawTokens() {
  for (let player of players) {
    const x = board.x + player.homeCol * cellSize;
    const y = board.y + player.homeRow * cellSize;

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
module.exports = {
  drawTokens,
};
