// CIRCLE: cos() for x and sin() for y, with the same angle
// A second, slower loop changes the size of the orbit
let orbitSpeed = 0.04;
let sizeSpeed = 0.01;

function setup() {
  createCanvas(400, 400);
  background(20, 30, 60);
  noStroke();
}

function draw() {
  background(20, 30, 60, 12); // low opacity leaves a trail

  let radius = 100 + sin(frameCount * sizeSpeed) * 60;
  let x = width / 2 + cos(frameCount * orbitSpeed) * radius;
  let y = height / 2 + sin(frameCount * orbitSpeed) * radius;

  fill(255, 220, 120);
  circle(x, y, 24);
}
