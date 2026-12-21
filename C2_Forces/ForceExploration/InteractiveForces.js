let mover;

function setup() {
    createCanvas(640, 240);
    moverA = new Mover(100, 30, 10); 
    moverB = new Mover(300,30, 2); 
    createP("Click mouse to apply a wind force.");
}

function draw() {
    background(255, 7);

    let gravity = createVector(0, 0.1);
    moverA.applyForce(gravity);
    moverB.applyForce(gravity);


    if (mouseIsPressed){
        let wind = createVector(0.1, 0);
        moverA.applyForce(wind);
        moverB.applyForce(wind);
    }

    moverA.invisibleForce(0.3, 100);
    moverA.applyMouseForce(0.03, 0);


    moverA.update();
    moverA.checkEdges();
    moverA.show();

    moverB.invisibleForce(0.7, 100);
    moverB.applyMouseForce(0.03, 0);

    moverB.update();
    moverB.checkEdges();
    moverB.show();

}
