// 플레이어 담당
let playerX = 300;
let playerY = 350;

function updatePlayer() {
  if (keyIsDown(LEFT_ARROW)) playerX -= 4;
  if (keyIsDown(RIGHT_ARROW)) playerX += 4;
}

function drawPlayer() {
  stroke(50, 100, 255);
  strokeWeight(3);


  line(playerX - 23, playerY - 13, playerX + 23, playerY - 13);
  line(playerX - 23, playerY - 13, playerX - 17, playerY + 21);
  line(playerX + 23, playerY - 13, playerX + 17, playerY + 21);
  line(playerX - 17, playerY + 21, playerX + 17, playerY + 21);

  line(playerX - 20, playerY, playerX + 20, playerY);
  line(playerX - 18, playerY + 9, playerX + 18, playerY + 9);
}
