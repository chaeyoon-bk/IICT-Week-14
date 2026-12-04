let pixelsize = 8;
let myScreen = [];

function setup(){
  createCanvas(400,400);
  let cols = width / pixelsize;
  let rows = height / pixelsize;

  for(let j = 0; j<rows;j++){
    myScreen[j] = [];
    for(let i = 0; i<cols; i++){
      myScreen[j][i] = random(255);
    }
  }
  describe("A 400 by 400 pixel grey canvas.");
}

function draw(){
  background(220);

  let cols = width / pixelsize;
  let rows = height / pixelsize;

  for(let j = 0;j<rows;j++){
   for(let i = 0;i<cols;i++){
      fill(myScreen[j][i]);
      rect(8*i, 8*j, pixelsize, pixelsize);
  }
}
}