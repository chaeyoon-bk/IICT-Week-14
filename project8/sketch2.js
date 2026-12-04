let cam;
let threshold = 100;
let xpos = [];
let ypos = [];
let trailSize = 50;

function setup(){
  createCanvas(640,480);
  cam = createCapture(VIDEO);
  cam.size(640,480);
  cam.hide();
  for(let i=0;i<trailSize;i++){
    xpos[i] = width/2;
    ypos[i] = height/2;
  }
}

function draw(){

    if(mouseIsPressed){
        threshold = map(mouseY, 0, height, 0, 255);
     }

  push();
  translate(width,0);
  scale(-1,1);
  image(cam,0,0);
  cam.loadPixels();

  let midX = 0;
  let midY = 0;
  let midCount = 0;

  for(let x = 0; x < width; x++){
    for(let y = 0; y < height; y++){
      let index = (y * width + x) * 4;
      let r = cam.pixels[index];
      let g = cam.pixels[index + 1];
      let b = cam.pixels[index + 2];
      let redValue = r - (g + b)/2;
      if(redValue > threshold){
        midX += x;
        midY += y;
        midCount += 1;
      }
    }
  }

  if(midCount > 0){
    midX /= midCount;
    midY /= midCount;
  }

  for(let i = 0;i<trailSize-1;i++){
    xpos[i] = xpos[i+1];
    ypos[i] = ypos[i+1];
  }
  xpos[trailSize -1] = midX;
  ypos[trailSize -1] = midY;

  for(let i=0;i<trailSize;i++){
    fill(255,0,0);
    circle(xpos[i],ypos[i],trailSize-i);
  }
  //fill(255,0,0);
  //circle(midX, midY, 20);


  pop();
}