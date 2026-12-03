const r = require("raylib");
const d = require("./dice");
const c = require("./chart");
const t = require("./tokens");
const setup = function () {
  const screen = {
    width: 800,
    height: 600,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Classic Ludo Game");
  r.SetTargetFPS(60);
};

function draw() {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  c.drawHomeLanes();
  c.drawHomes();
  c.drawGrid();
  c.drawCentre();

  t.drawTokens();

  d.drawDice();

  r.DrawText("LUDO", 310, 15, 25, r.BLACK);

  r.EndDrawing();
}

function update() {
  d.updateDice();
}

function loop() {
  while (!r.WindowShouldClose()) {
    update();
    draw();
  }
}

function end() {
  r.CloseWindow();
}

const main = function () {
  setup();
  loop();
  end();
};

main();
