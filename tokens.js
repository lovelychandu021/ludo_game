const r = require("raylib");

const cellSize = 32;

const board = {
  x: 160,
  y: 60,
};

const players = [
  {
    color: r.RED,
    homeRow: 0,
    homeCol: 0,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
  {
    color: r.GREEN,
    homeRow: 0,
    homeCol: 9,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
  {
    color: r.YELLOW,
    homeRow: 9,
    homeCol: 0,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
  {
    color: r.BLUE,
    homeRow: 9,
    homeCol: 9,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
];

const homePositions = [
  [64, 64],
  [128, 64],
  [64, 128],
  [128, 128],
];

function moveTokenOut(playerIndex, tokenIndex) {
  const player = players[playerIndex];
  const token = player.tokens[tokenIndex];

  if (token.position === -1) {
    token.position = 0;
  }
}

function drawTokens() {
  for (const player of players) {
    const homeX = board.x + player.homeCol * cellSize;
    const homeY = board.y + player.homeRow * cellSize;

    for (let i = 0; i < player.tokens.length; i++) {
      const token = player.tokens[i];

      if (token.position === -1) {
        const [offsetX, offsetY] = homePositions[i];
        r.DrawCircle(homeX + offsetX, homeY + offsetY, 15, player.color);
        const center = { x: homeX + offsetX, y: homeY + offsetY };
        r.DrawRing(center, 10, 15, 0, 360, 180, r.BLACK);
      }

      if (token.position === 0) {
        const newhomeX = board.x + 2 * cellSize - cellSize / 2;
        const newhomeY = board.y + 6 * cellSize + cellSize / 2;
        r.DrawCircle(newhomeX, newhomeY, 15, player.color);
        const center = { x: newhomeX, y: newhomeY };
        r.DrawRing(center, 10, 15, 0, 360, 180, r.BLACK);
      }
    }
  }
}

module.exports = {
  drawTokens,
  moveTokenOut,
};
