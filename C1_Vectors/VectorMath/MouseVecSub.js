function setup() {
    createCanvas(640, 240);
}

function draw() {
    background(255);
    let mouse =  createVector(mouseX, mouseY);
    let center =  createVector(width / 2, height / 2);

    // draw original two vectors
    stroke(200);
    strokeWeight(4);
    line(0, 0, mouse.x, mouse.y);
    line(0, 0, center.x, center.y);
    // different types of vector based math

    mouse.sub(center);
    // draw a line to represent the result of the subtraction
    stroke(0);
    translate(width / 2, height / 2);
    line(0, 0, mouse.x, mouse.y)
}
