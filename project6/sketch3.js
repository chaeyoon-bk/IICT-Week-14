let mxs = [];
let mys = [];

function setup(){
    createCanvas(400,400);
    for(let i=0;i<50;i++){
        mxs[i] = 0;
        mys[i] = 0;
    }
}

function draw(){
    background(0);

    for(let i=0;i<mxs.length-1;i++){
        mxs[i] = mxs[i+1]
        mys[i] = mys[i+1]

    }
    mxs[mxs.length-1] = mouseX;
    mys[mys.length-1] = mouseY;

    for(let i=0;i<50;i++){
        noStroke();
        fill(255,100)
        circle(mxs[i], mys[i], 50-i);
    }
}