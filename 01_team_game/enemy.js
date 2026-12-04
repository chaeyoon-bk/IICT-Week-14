// 적 담당
let enemyX;
let enemyY = 0;

function setupEnemy() {
  enemyX = random(width);
}

function updateEnemy() {
  enemyY += 5;
  if (enemyY > height) {
    enemyY = 0;
    enemyX = random(width);
  }
}

function drawEnemy() {
  fill(255);
  noStroke();

  let cx = enemyX + 15;
  let cy = enemyY + 15;
  let outerRadius = 15;
  let innerRadius = 7;

  beginShape();
  for (let i = 0; i < 10; i++) {
    let angle = -HALF_PI + i * TWO_PI / 10;
    let radius = i % 2 === 0 ? outerRadius : innerRadius;
    vertex(cx + cos(angle) * radius, cy + sin(angle) * radius);
  }
  endShape(CLOSE);
}
