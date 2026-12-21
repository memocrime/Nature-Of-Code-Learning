class Ball {
    constructor(width, height, boxSize) {
        this.boxSize = boxSize
        this.position = createVector( 0, 0, 0 )
        this.velocity = createVector( 2, 6 ,2 )
        this.radius = 10
    }

    update(){
        // put this update method in the updating frame function
        this.position.add(this.velocity)

    }

    checkEdges() {
        // Outer edge of the ball has reached the edge of the cubical box if it
        // has traveled, from the center, a distance greater than half the length
        // of a side of the radius of a ball addressed in all 3 dimensions

        if (
            this.position.x > this.boxSize / 2 - this.radius ||
            this.position.x < -this.boxSize / 2 + this.radius
        ) {
            // reverse the velocity
            this.velocity.x *= -1;
        }


        if(
            this.position.y > this.boxSize / 2 - this.radius ||
            this.position.y < -this.boxSize / 2 + this.radius
        ) {
            // reverse the velocity
            this.velocity.y *= -1;
        }


        if(
            this.position.z > this.boxSize / 2 - this.radius ||
            this.position.z < -this.boxSize / 2 + this.radius
        ) {
            // reverse the velocity
            this.velocity.z *= -1;
        }
    }

    show(){
        // isolated render settings
        push();
        translate(this.position.x, this.position.y, this.position.z);
        normalMaterial();
        sphere(this.radius);
        pop();
    }
}
