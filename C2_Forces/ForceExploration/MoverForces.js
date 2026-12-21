let mover;

function setup() {
    createCanvas(640, 240);
    mover = new Mover(); 
}

function draw() {
    background(255, 7);
    let wind = 0.2;
    let gravity = -0.098;

    mover.applyForce(wind);
    mover.applyForce(gravity);

    mover.update();
    mover.checkEdges();
    mover.show();
}
