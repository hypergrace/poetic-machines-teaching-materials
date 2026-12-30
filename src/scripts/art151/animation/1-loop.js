// LOOP: count up, then jump back to the start
let x = 0;
let speed = 2;
let d = 50;

function setup() {
  createCanvas(400, 200);
  noStroke();
}

function draw() {
  background(20, 30, 60);
  fill(255, 180, 90);
  circle(x, height / 2, d);

  x = x + speed;
  if (x > width + d / 2) {
    x = -d / 2; // start again just off the left edge
  }
}
