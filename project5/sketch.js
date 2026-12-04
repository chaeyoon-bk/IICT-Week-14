let myCar1;
let myCar2;
let myCar3;

function setup() {
  createCanvas(200, 200);
  myCar1 = new Car(color(255,0,0), 0, 100, 1);
  myCar2 = new Car(color(0,0,255),0, 50, 2);
  myCar3 = new Car(color(0,255,0),0, 25, 3);
}

function draw() {
  background(255);

  myCar1.move();
  myCar1.display();

  myCar2.move();
  myCar2.display();

  myCar3.move();
  myCar3.display();
}

class Car{

  constructor(carColor, carX, carY, carSpeed) {
    this.c = carColor;
    this.x = carX;
    this.y = carY;
    this.speed = carSpeed;
  }

  display(){
    rectMode(CENTER);
    stroke(0);
    fill(this.c);
    rect(this.x, this.y, 20,10);
  }

  move(){
    this.x = this.x + this.speed;
    if(this.x > width) {
      this.x = 0;
    }
  }

}