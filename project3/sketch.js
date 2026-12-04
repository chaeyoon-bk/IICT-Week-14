let fontObt;
let fontDot;

function preload() {
  fontObt = loadFont("assets/fonts/AppleGothic.ttf")
  fontDot = loadFont("assets/fonts/Microsoft Sans Serif.ttf")
}


function setup() {
  createCanvas(400, 400);
  textSize(40);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(255);

  let h = nf(hour(), 2);
  let m = nf(minute(), 2);
  let s = nf(second(), 2);

  text(h + ":" + m + ":" + s, 200, 100);
}



function draw() {
  background(255);

  // 시계 테두리
  translate(200, 200);
  stroke(0);
  strokeWeight(2);
  noFill();
  circle(0, 0, 300);

  // 현재 시각을 각도로 변환
  let h = map(hour() % 12 + minute() / 60, 0, 12, 0, TWO_PI);
  let m = map(minute(), 0, 60, 0, TWO_PI);
  let s = map(second(), 0, 60, 0, TWO_PI);

  // 시침
  push();
  rotate(h);
  strokeWeight(6);
  line(0, 0, 0, -75);
  pop();

  // 분침
  push();
  rotate(m);
  strokeWeight(4);
  line(0, 0, 0, -110);
  pop();

  // 초침
  push();
  rotate(s);
  stroke(255, 0, 0);
  strokeWeight(2);
  line(0, 0, 0, -125);
  pop();
}
