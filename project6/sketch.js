let cars = [];

function setup() {
  createCanvas(400, 400);

  
  for(let i=0; i<10; i++){
  cars.push(new Car(color(random(255),random(255),random(255)),random(width),20+40*i));

  }

}


function draw() {

  background(255);
  for(let i=0; i<10; i++){
    cars[i].move();
    cars[i].display();
  }

  }

