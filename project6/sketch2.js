let numCircles = 10;

function setup(){
    createCanvas(400,400);
}

function draw(){
    background(220);
    for(let i=0; i<numCircles; i++){
        circle(width/numCircles/2 + width/numCircles * i, height/2, 10);
    }
}