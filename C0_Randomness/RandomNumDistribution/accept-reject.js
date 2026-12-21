
let randomCounts = []; // keeps track of how often certain numbers are counted

let total = 20; // total number of counts

function setup(){
    createCanvas(640, 240);
    for (let i = 0; i < total; i++) {
        randomCounts[i] = 0;
    }
}


function draw(){
    background(255);
    
    // this just scales it up to the random counts length
    let index = int(acceptReject() * randomCounts.length);
    randomCounts[index]++;
    
    stroke(0);
    strokeWeight(2);
    fill(127);

    let w = width / randomCounts.length;

    for (let x = 0; x < randomCounts.length; x++) {
        rect(x * w, height - randomCounts[x], w - 1, randomCounts[x]);
    }
}

function acceptReject () {
    while (true) {
        // picked a random value and assigned the probability
        let r1 = random(1);
        let probability = r1;

        // pick a second random value and if it qualifys we are done
        let r2 = random(1);
        if (r2 < probability) {
            return r1;
        }
    }
}
