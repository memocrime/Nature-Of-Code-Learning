// Creating a global walker object
let walker;

function setup() {
    createCanvas(640, 240);
    // I think this is a keyword of how to create a new class
    walker = new Walker();
    background(255);
}

function draw() {
    walker.step();
    walker.show();
}

class Walker {

    constructor() {
        this.x = width / 2;
        this.y = height / 2;
    }

    show() {
        strokeWeight(2);
        stroke(0);
        point(this.x, this.y);
    }

    step() {
        // random gaussian stuff
        // let xstep = randomGaussian(0, 5);
        // let ystep = randomGaussian(0, 5);
        let step = 5;
        
        // simple way to have the value be 50/50 random between moving left or right
        let xstep = acceptreject() * step;
        if (random([false, true])) {
            xstep *= -1;
        }

        let ystep = acceptreject() * step;
        if (random([false, true])) {
            ystep *= -1;
        }

        this.x += xstep;
        this.y += ystep;
    }
}
function acceptreject(){

    // we have to do this forever until we find a qualifying val
    while(true){
        // random number picked
        let r1 = random(1);
        
        // making the probability squared
        let probability = r1 * r1;
        
        let r2 = random(1);
        
        // if our other random number is less than r squared it will return our first value
        if (r2 < probability){
            return r1;
        }
    }
}


