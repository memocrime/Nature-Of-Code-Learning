class Oscillator{
    constructor(x, y, mass){
        this.angle = createVector();

        // random velocities and amplitudes
        this.angleVelocity = createVector(random(-0.05, 0.05), random(-0.05, 0.05));
        this.amplitude = createVector(random(20, width / 2), random(20, height / 2)); 
    }

    update() {
        this.angle.add(this.angleVelocity);

    }

    show() {
        // oscillate on the x and y axis
        let x = sin(this.angle.x) * this.amplitude.x;
        let y = sin(this.angle.y) * this.amplitude.y;


        push(); // save the current state so it doesn't affect the rest of the world
        translate(width / 2, height / 2);
        stroke(0);
        fill(127);
        line(0, 0, x, y);
        circle(x, y, 32);
        pop();
    }
}
