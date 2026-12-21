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
        let xstep;
        let ystep;

        let r = random(1);
        
        if (r < 0.1) {
            xstep = random(-100, 100);
            ystep = random(-100, 100);
        } else {
            xstep = random(-1, 1);
            ystep = random(-1, 1);
        }

        this.x += xstep;
        this.y += ystep;
    }
}


