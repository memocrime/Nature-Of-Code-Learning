let boxSize;
let ball;

function setup() {
    createCanvas(640, 240, WEBGL);
    boxSize = width / 4;
    ball = new Ball(width, height, boxSize);
}

function draw() {
    background(255);

    orbitControl();
    noFill();
    rotateX(PI / 3);
    rotateY(PI / 1.5);
    box(boxSize);
    ball.update();
    ball.checkEdges();
    ball.show();
}
