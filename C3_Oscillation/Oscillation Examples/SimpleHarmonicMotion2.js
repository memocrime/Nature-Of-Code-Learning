let angle = 0;
let angleVelocity = 0.05;

function setup() {
    createCanvas(640, 240);
}

function draw() {
    background(255);


    let amplitude = 200;
    let x = amplitude * sin(angle);
    angle += angleVelocity;


    stroke(0);
    fill(127);
    translate(width / 2, height / 2);
    line(0, 0, x, 0);
    circle(x, 0, 48);
}
