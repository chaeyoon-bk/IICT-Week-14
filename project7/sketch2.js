
function setup(){

}

function draw(){
background(220);
push()
translate(width,0);
scale(-1,1)
image(camera,0,0)
cam.loadPixels();

pop()
}