let catcher;
let raindropTimer = 1000;
let raindropInverval = 100;
let raindrops = [];
let dropLimit = 100;
let score = 0;
let stage = "START"
let playTimer = 0;
let playInterval = 5000;
let dropSound;
let mode = 0;
let bgms = [];
let bgm;
let bgColors = [];
let bgColor;
let rdColors = [];
let rdColor;

function setup(){
    createCanvas(400,400);
    catcher = new Catcher(50);
    bgColors = [
        color(189,46,91),
        color(162,52,297),
        color(233,187,65),
    ]
    rdColors = [
        color(255,240,180,180),
        color(120,255,235,180),
        color(20,40,180,160)
    ]
}

function preload(){
    dropSound = loadSound("assets/waterdrip.mp3");
    bgms[0] = loadSound("assets/sunsetDrive.mp3");
    bgms[1] = loadSound("assets/cyberpunkNeon.mp3");
    bgms[2] = loadSound("assets/retroSynth.mp3");

}

function draw(){
    //if(stage === "START"){
    //    drawStart();
    //}else if(stage === "PLAYING"){
    //    drawPlaying();
    //}else{
    //    drawGameover();
    //}

    switch(stage){
        case "START":
            drawStart();
            break;
        case "PLAYING":
            drawPlaying();
            break;
        case "GAMEOVER":
            drawGameover();
            break;
    }

}

function drawStart(){
    background(220);
    textAlign(CENTER, CENTER);
    textSize(40);
    fill(0);
    text("CLICK TO START", width/2, height/2);
}

function drawPlaying(){
    background(bgColor);
    catcher.setLocation(mouseX, mouseY);
    catcher.display();
    if(millis()>raindropTimer){
        //console.log('raindrop created.')
        raindrops.push(new Raindrop(rdColor))
        raindropTimer += raindropInverval;
    }
    for(let i=0;i<raindrops.length;i++){
        raindrops[i].move();
        raindrops[i].display();
    }
    for(let raindrop of raindrops){
        if(catcher.intersect(raindrop)){
            console.log("caught!")
            score +=1
            dropSound.play();
            raindrop.caught();
        }
        raindrop.move();
        raindrop.display();
    }
    if(raindrops.length > dropLimit){
        let newRaindrops = [];
        for(let i=0;i<dropLimit/2;i++){
            newRaindrops[i] = raindrops[i+int(dropLimit/2)]
        }
        raindrops = newRaindrops;
    }
    textAlign(LEFT, TOP);
    fill(0);
    textSize(30);
    text(`score: ${score}`,20,20);
    textAlign(RIGHT, TOP);
    text(`time: ${int(raindropTimer/1000)}`, width-20, 20);

    if(millis() > playTimer + playInterval){
        stage = "GAMEOVER"
    }
}

function drawGameover(){
    background(220);
    textAlign(CENTER, CENTER);
    textSize(40);
    fill(0);
    text("GAMEOVER", width/2, height/2-30);
    text(`SCORE: ${score}`, width/2, height/2+30);
}

function mousePressed(){
    if(stage === "START"){
        stage = "PLAYING"
        playTimer = millis();
        raindropTimer = millis();
        mode = int(random(3));
        bgm = bgms[mode];
        bgm.loop();
        bgColor = bgColors[mode];
        rdColor = rdColors[mode];
        raindrops = [];
    }else if(stage === "GAMEOVER"){
        stage = "START"
        score = 0;
        playTimer = 0;
        bgm.stop();
    }
}