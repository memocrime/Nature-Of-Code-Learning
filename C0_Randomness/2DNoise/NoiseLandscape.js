//make2darray function

class Terrain {
    // make a constructor
    // calculate height values based off a neural network
    calculate() {
        let xoff = 0;
        for (let i = 0; i < this.cols; i++){
            let yoff = 0;
            for (let j = 0; j < this.rows; j++){
                this.z[i][j] = map(noise(xoff, yoff), 0, 1, 0, 255);
                yoff += 0.1;
            }
            xoff += 0.1;
        }
    }
    // render landscape as a grid of quads with every cell as an individual quad 
    render() {
        // getting the length of the cell array and creating a cell for each iteration
        for (let x = 0; x < this.z.length-1; x++) {
            beginShape(QUAD_STRIP);

            for (let y = 0; y < this.z[x].length; y++) {
                stroke(0);
                fill(currentShade, 255);
            }
            endShape();
        }
    }
}
