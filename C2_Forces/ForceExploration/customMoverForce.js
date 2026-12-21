class Mover{

    constructor(x, y, mass) {
        this.mass = mass;
        this.position = createVector(x, y);
        this.velocity = createVector(0, 0);
        this.acceleration = createVector(0, 0);
    }

    invisibleForce(strength, margin) {

        //let dist = map(p5.Vector.dist(this.position, bound1), 0, width, 0, 1);
        let distFromRight = width - this.position.x;
        let distFromLeft = this.position.x;
        let invisForce = createVector(0, 0);

        if (distFromRight < margin) {
            invisForce.x -= strength;
        } else if (distFromLeft < margin) {
            invisForce.x += strength;
        }

        this.applyForce(invisForce);
    }

    applyForce(force) {
        let f = p5.Vector.div(force, this.mass); // accel equation with newtons second law
        this.acceleration.add(f);
    }

    applyMouseForce(strength) {
        let mouse = createVector(mouseX, mouseY);
        let dir = p5.Vector.sub(this.position, mouse).normalize();
        let mouseWind = p5.Vector.mult(dir, strength);

        this.acceleration.add(mouseWind);
        console.log(mouseWind);
    }

    update() { 
        this.velocity.add(this.acceleration);
        this.position.add(this.velocity);
        this.acceleration.mult(0);
    }
    
    show() {
        stroke(0);
        strokeWeight(2);
        fill(127);
        circle(this.position.x, this.position.y, this.mass * 16);
    }

    checkEdges() {
        let radius = (this.mass * 16) / 2;

        if (this.position.x > width - radius){
            this.position.x = width - radius;
            this.velocity.x *= -1;
        } else if (this.position.x < 0 + radius){
            this.velocity.x *= -1;
            this.position.x = 0;
        }

        if (this.position.y > height - radius){
            this.velocity.y *= -1;
            this.position.y = height - radius;
        }
    }
}

