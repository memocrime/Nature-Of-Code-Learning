class Mover{
    // what we want to do is something like mover.applyForce(gravity) etc im assuming
    // we create another method to be able to do this

    constructor() {
        this.position = createVector();
        this.velocity = createVector();
        this.acceleration = createVector();
    }

    applyForce(force){
        // this.acceleration = force; // newtons second law wherein mass is 1 therefore we don't need to worry
        this.acceleration.add(force); // this example factors in sum of forces / mass = accel
    }

    update() { 
        this.velocity.add(this.acceleration);
        this.velocity.limit(this.topSpeed);
        this.position.add(this.velocity);
        this.acceleration.mult(0);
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

