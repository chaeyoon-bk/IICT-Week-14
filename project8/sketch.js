let cam;
let threshold = 100;
let penLayer;

function setup(){
  createCanvas(640,480);
  cam = createCapture(VIDEO);
  cam.size(640,480);
  cam.hide();
  penLayer = createImage(640,480);
}

function draw(){
  if(mouseIsPressed){
    threshold = map(mouseY, 0, height, 0, 255);
    penLayer = createImage(640,480);
  }

  push();
  translate(width,0);
  scale(-1,1);
  image(cam,0,0);
  cam.loadPixels();
  penLayer.loadPixels();

  for(let x = 0; x < width; x++){
    for(let y = 0; y < height; y++){
      let index = (y * width + x) * 4;
      let r = cam.pixels[index];
      let g = cam.pixels[index + 1];
      let b = cam.pixels[index + 2];
      let redValue = r - (g + b)/2;
      if(redValue > threshold){
        penLayer.pixels[index] = 255;
        penLayer.pixels[index + 3] = 255;
      }
    }
  }
  penLayer.updatePixels();
  image(penLayer,0,0,width,height);
  pop();
}