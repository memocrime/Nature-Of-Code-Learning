class Mover{
    // Encapsulating setup() and draw() methods into a class
    constructor() {
        // creating some random vectors with this
        this.position = createVector(random(width), random(height));
        this.velocity = createVector(random(-2, 2), random(-2, 2));
        this.acceleration = createVector(-0.001,0.01);
        this.topSpeed = 10;
    }

    // Since this needs to move on each frame we will make update() and show() 
    // the update will contain the motion and the show the object settings
    update() { 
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

