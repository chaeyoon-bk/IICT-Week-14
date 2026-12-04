class Car {
  constructor(c, x, y) {
    this.c = c;
    this.x = x;
    this.y = y;
    this.speed = 2;
    this.t = random(1000);
  }

  display() {
    push();
    translate(this.x, this.y);

    noStroke();
    let heavy = this.speed > 3.5;
    let puffs = heavy ? 4 : 2;
    for (let i = 0; i < puffs; i++) {
      let px = -7 - i * 2;
      let py = (noise(this.t + i * 10, frameCount * 0.1) - 0.5) * 3;
      if (heavy) {
        fill(60, 60, 60, 170 - i * 30);
        circle(px, py, 3 + i * 0.5);
      } else {
        fill(190, 190, 190, 110 - i * 40);
        circle(px, py, 3);
      }
    }

    stroke(0);
    strokeWeight(1);
    fill(this.c);
    rect(-5, -2, 20, 5);
    rect(-1, -5, 11, 3);
    fill(200, 230, 255);
    rect(5, -4, 4, 2);
    fill(30);
    circle(0, 3, 4);
    circle(10, 3, 4);

    pop();
  }

  move() {
    this.t = this.t + 0.01;
    this.speed = constrain(map(noise(this.t), 0.3, 0.7, 2, 5), 2, 5);
    this.x = this.x + this.speed;
    if (this.x - 15 > width) {
      this.x = -15;
    }
  }
}
