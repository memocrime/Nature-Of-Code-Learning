let oscillators = [];
let numObjects = 10;

function setup() {
    createCanvas(640, 240);

    for (let i = 0; i < numObjects; i++) {
        oscillators.push(new Oscillator());
    }
}

function draw() {
    background(255);

    for (let i = 0; i < oscillators.length; i++) {
        oscillators[i].update();
        oscillators[i].show();
    }
}
