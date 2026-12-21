class Mover{
    constructor() {
        this.position = createVector(random(width), random(height));
        this.velocity = createVector(random(-2, 2), random(-2, 2));
        this.acceleration;
        this.topSpeed = 10;
        this.xoff = 0;
        this.yoff = 0;
    }

    update() { 
        // here instead we will make a random 2D vector for the accel, this way each frame will
        // change the accel. This is accessed through the vector class.
        this.acceleration = createVector(map(noise(this.xoff), 0, 1, -1, 1), map(noise(this.yoff), 0 ,1, -1, 1))
        
        // increment the time domain
        this.xoff += 1;
        this.yoff += 1;

        //this.acceleration.mult(0.5);

        this.acceleration.mult(random(2));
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
