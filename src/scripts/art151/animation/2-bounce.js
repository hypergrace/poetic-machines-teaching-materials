// BOUNCE: count up, then turn around
let x = 100;
let speed = 3;
let d = 50;

function setup() {
  createCanvas(400, 200);
  noStroke();
}

function draw() {
  background(20, 30, 60);
  fill(120, 220, 200);
  circle(x, height / 2, d);

  x = x + speed;
  if (x > width - d / 2 || x < d / 2) {
    speed = speed * -1; // change direction
  }
}
