let mover;

function setup() {
    createCanvas(640, 240);
    mover = new Mover(); 
}

function draw() {
    background(255, 7);
    mover.update();
    mover.checkEdges();
    mover.show();
}
