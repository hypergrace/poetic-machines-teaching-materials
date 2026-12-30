// WAVE: sin() swings smoothly between -1 and 1
let waveSpeed = 0.03;
let waveHeight = 60;
let spacing = 20;

function setup() {
  createCanvas(400, 200);
  noStroke();
}

function draw() {
  background(20, 30, 60);
  fill(255, 120, 160);

  for (let x = spacing / 2; x < width; x += spacing) {
    let y = height / 2 + sin(frameCount * waveSpeed + x * 0.02) * waveHeight;
    circle(x, y, 14);
  }
}
