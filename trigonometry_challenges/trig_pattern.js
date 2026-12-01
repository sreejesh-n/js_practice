const r = require("raylib");

function setup(WIDTH, HEIGHT, title, FPS) {
  r.InitWindow(WIDTH, HEIGHT, title);
  r.SetTargetFPS(FPS);

  const screen = { width: WIDTH, height: HEIGHT };
  const center = { x: WIDTH / 2, y: HEIGHT / 2 };

  const theta = 0;

  return { screen, center, theta };
}

function draw() {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.EndDrawing();
}

function loop() {
  while (!r.WindowShouldClose()) {
    // no update!
    draw();
  }
}

function tearDown() {
  r.CloseWindow();
}

function main() {
  const WIDTH = 600;
  const HEIGHT = 400;
  const FPS = 60;

  const world = setup(WIDTH, HEIGHT, title, FPS);
  loop(world);

  tearDown();
}

main();
