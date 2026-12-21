// Creating a global walker object
let walker;

function setup() {
    createCanvas(640, 240);
    // I think this is a keyword of how to create a new class
    walker = new Walker();
    background(255);
    walker.UniformTest1();
    walker.UniformTest2();
}

function draw() {
    walker.randStep();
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
        let xstep = random(-1, 1);
        let ystep = random(-1, 1);  
        this.x += (xstep + 0.1);
        this.y += ystep;
    }

    randStep() {
        let r = random(1);

        let scaledX = (mouseX / 1000);
        let scaledY = (mouseY / 1000);

        if (r < 0.6) {
            // 40% chance to move towards cursor up
            this.y += scaledY;
        } else if (r < 0.4) {
            // 60% chance to move towards cursor down
            this.y -= scaledY;
        } else if (r < 0.5) {
            // 50% chance to move towards cursor right
            this.x += scaledX;
        } else {
            // normal chance to move towards left
            this.x -= scaledX;
        }
    }


    // Uniformity in randomess tests
    UniformTest1() {
        let stuff = [1, 1, 2, 3, 3];
        let value = random(stuff);
        print(value);
    }

    UniformTest2() {
        let probability = 0.1;
        let r = random(1);
        if (r < probability) {
            print("Its higher than the 0.1!");
        }
    }

    UniformTest2() {
        let num = random(1);
        if (num < 0.6) {
            print("Its higher than 0.6!");
        } else if (num < 0.7) { 
            print("Its greater than or equal to 0.6 and less than 0.7");
        }

    }

}


