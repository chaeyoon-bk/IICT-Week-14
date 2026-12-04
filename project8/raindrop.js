class Raindrop{
    constructor(_c){
        this.r = 10;
        this.x = random(width);
        this.y = -10;
        this.c = _c
        this.speed = random(2,5);
    }
    move(){
        this.y += this.speed;
    }
    display(){
        for(let i = 2;i<this.r;i++){
            noStroke();
            fill(this.c, 30+i*30);
            ellipse(this.x,this.y+i*4,i * 2);
        }
    }
    caught(){
        this.y = -100;
        this.speed = 0;
    }
}