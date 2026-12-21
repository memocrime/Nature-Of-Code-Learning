// Creating a global walker object
let walker;

function setup() {
    createCanvas(640, 240);
    // I think this is a keyword of how to create a new class
    background(255);
}

let t = 0; // defining our time which is gonna pick out the noise value
let width = 5; // defining the width of the values

function draw() {
    let n = noise(t);
    let x = map(n, 0, 1, 0, width);
    ellipse (x, 180, 16, 16);
    t += 0.01;
/*
    width = 700;
    let x = noise(0, width)
    circle(x, 180, 16);
    fill(255);
*/
}
