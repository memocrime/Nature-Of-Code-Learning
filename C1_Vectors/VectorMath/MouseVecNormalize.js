function setup() {
    createCanvas(640, 240);
}

// this sketch seeks to show the vector between the mouse and the center 
// with a fixed length regardless of the length of the original vector
function draw() {
    background(255);

    let mouse =  createVector(mouseX, mouseY);
    let center =  createVector(width / 2, height / 2);
    mouse.sub(center);

    translate(width / 2, height / 2);
    stroke(200);
    line(0, 0, mouse.x, mouse.y);

    mouse.normalize();
    // we have to scale this so that we can see it in the coordinate system of our canvas
    mouse.mult(50);

    stroke(0);
    strokeWeight(8);
    line(0, 0, mouse.x, mouse.y)
}
