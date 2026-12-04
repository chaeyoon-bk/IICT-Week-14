class Catcher{
    constructor(_r){
        this.r = _r;
        this.x = -_r;
        this.y = -_r;

    }
    setLocation(_x, _y){
        this.x = _x;
        this.y = _y;

    }
    display(){
        noStroke();
        fill(255);
        ellipse(this.x, this.y, this.r * 2);
    }
    intersect(raindrop){
        let d = dist(this.x, this.y, raindrop.x, raindrop.y);
        //if(d <= this.r + raindrop.r){
        //    return true;
        //}else{
        //    return false;
        //}
        return d <= this.r + raindrop.r
    }
}