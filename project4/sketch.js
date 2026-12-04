let x = 100;  // x location of square
let y = 0;   // y location of square
let vy = 0;  // velocity of square

let gravity = 0.1;

function setup() {
  createCanvas(200, 200);
}

function draw() {
  background(255);

  // Display the square
  fill(0);
  noStroke();
  rectMode(CENTER);
  rect(x, y, 10, 10);

  y = y + vy;

  vy = vy + gravity;

  // If square reaches the bottom
  // Reverse speed
  if (y > height) {
    vy = vy * -0.95;
  }
}