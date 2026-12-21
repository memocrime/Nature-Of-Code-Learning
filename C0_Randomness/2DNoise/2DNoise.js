// Creating a global walker object
let walker;

function setup() {
    createCanvas(640, 240);
    // tell p5 we are gonna work with pixels
    loadPixels();

    // create the x offset
    let xoff = 0.0;

    // similar to the other function but uses an x and y offset to give smoothness
    for (let x = 0; x < width; x++) {

        // create the y offset for each x coord
        let yoff = 0.0;

        for (let y = 0; y < height; y++) {

            noiseDetail(6, 0.25)
            // using the x and y offset for the noise
            let brightness = map(noise(xoff, yoff), 0, 1, 0, 255);

            let index = (x + y * width) * 4;


            pixels[index] = brightness;
            pixels[index + 1] = (brightness - 90);
            pixels[index + 2] = brightness;
            pixels[index + 3] = 255;

            // increment y and then x offsets
            yoff += 0.08;
        }
        xoff += 0.08;
    }
    updatePixels();
}

function draw() {}

    // starts a for loop for each pixel on the x axis and then nested the y so it does x * y 
    // amounts of calculations for each pixel
/*
    for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
            let index = (x + y * width) * 4;

            let brightness = random(255);

            pixels[index] = brightness;
            pixels[index + 1] = brightness;
            pixels[index + 2] = brightness;
            pixels[index + 3] = 255;

        }
    }
    updatePixels();
*/


