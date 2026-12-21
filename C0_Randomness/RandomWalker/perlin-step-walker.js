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


        this.oldx = this.x;
        this.oldy = this.y;

        this.tx = 0;
        this.ty = 10000;
    }

    step() {

        /*
        I think the way this works is that we have the original translate x and y coords for the noise
        function to seperately take in as the first space parameter but then on each frame we are mapping
        the noise between -1 and 1 instead of 0 and 1 and then adding it onto the x and y values to animate
        the line.

        For the oldx stuff we save the first position which is i think 320 in old x so our starting postion
        and then on each frame when it shows the line basically draw the line onto the screen with the old
        values then set the last frames values to the current ones and iterate on that 
        */
        this.x += map(noise(this.tx), 0, 1, -1, 1); // gives back a -1 to 1 range x and y coord
        this.y += map(noise(this.ty), 0, 1, -1, 1);

        this.tx += 0.01; // these are the "time" values for the noise function
        this.ty += 0.01;

    }

    show() {
        stroke(2);
        line(this.oldx, this.oldy, this.x, this.y);
        //circle(this.x, this.y, 48);
        this.oldx = this.x;
        this.oldy = this.y;
    }

}
