class Mover{
    // Encapsulating setup() and draw() methods into a class
    constructor() {
        // creating some random vectors with this
        this.position = createVector(width / 2, height / 2);
        this.velocity = createVector(0, 0);
        this.acceleration = createVector(0, 0);
        this.topSpeed = 5;
    }

    // Since this needs to move on each frame we will make update() and show() 
    // the update will contain the motion and the show the object settings
    update() { 
        let mouse = createVector(mouseX, mouseY);
        let dir = p5.Vector.sub(mouse, this.position);
        let maxMag = 0.3;

        // my version
        //let newMag = map(mouse.mag(), dir.mag(), 0, maxMag);

        // their version 
        let newMag = map(dir.mag(), 0, max(width, height), maxMag, 0);

        dir.setMag(newMag);
        this.acceleration = dir;


        this.velocity.add(this.acceleration);
        this.velocity.limit(this.topSpeed);
        this.position.add(this.velocity);
    }
    
    show() {
        stroke(0);
        strokeWeight(2);
        fill(127);
        circle(this.position.x, this.position.y, 48);
    }

    checkEdges() {
        // We use this function so that when it touches on of the edges it is placed on the other
        if (this.position.x > width){
            this.position.x = 0;
        } else if (this.position.x < 0){
            this.position.x = width;
        }

        // Do the same for the y
        if (this.position.y > height){
            this.position.y = 0;
        } else if (this.position.y < 0){
            this.position.x = height;
        }
    }
}

