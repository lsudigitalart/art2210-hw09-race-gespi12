let yellowcar; 
let greycar;
let imgYellow, imgGrey

function preload() {
  imgYellow = loadImage("yellowcar.webp");
  imgGrey = loadImage("greycar.png");
  track = loadImage("track.webp");
}

function setup() {
  createCanvas(2000, 600);

  yellowcar = new RaceCar(140, 25, 1.0203, imgYellow); 
  greycar = new RaceCar(60, 25, 1.02, imgGrey);
}

function draw() {
  background(220);
    image(track, 0, 0, 2000, 1500);
  yellowcar.display(); 
  greycar.display();
  yellowcar.move();
  greycar.move();
}

function RaceCar(tempY, tempSize, tempSpeed, tempImg) { 

  this.speed = tempSpeed; 
  this.size = tempSize;
  this.yPos = tempY;
  this.xPos = 10;
  this.img = tempImg;

  this.display = function() {
    if (this.img) {
        console.log("Displaying image at ", this.xPos, this.yPos);
        const w = this.img.width * this.size;
        const h = this.img.height * this.size;
        image(this.img, this.xPos, this.yPos, 150, 150);
    } else {;
        fill (blue);
        square(this.xPos, this.yPos, this.size);
    }
  }

  this.move = function() {
    this.xPos = this.xPos * this.speed;
  }

}
