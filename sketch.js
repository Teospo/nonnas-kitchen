/* 
Matteo Spotorno
Nostalgia A
Dec 18, 2025

interaction:
  - hover around room to find & play sounds; click to play
  - double click to stop all sounds

*/


//background image
let room;

//sounds:
let tv;
let clock;
let pot;
let speech;

function preload() {
  soundFormats('mp3');
  tv = loadSound("assets/football-game.mp3")
  clock = loadSound("assets/grandfather-clock.mp3")
  pot = loadSound("assets/pot-boiling.mp3")
  speech = loadSound("assets/speech.mp3")
  room = loadImage("assets/room.png")
}

function setup() {
  createCanvas(800, 600);
  imageMode(CENTER);
 
}

function draw() {
  background(220, 200, 200);
  
  
  //BACKGROUND:
  image(room, width/2, height/2, 800, 600);

  
  //CAPTION:
  caption();
  
  
//HOVER//////////////////////////////
  noStroke();
  fill(200, 100, 100, 100);
  
  //TV:
  if (mouseX < 100 && mouseY > 230 && mouseY < 380) { //range
    rect(0, 230, 100, 150); //tv
  }
  //CLOCK:
  if (mouseX > 280 && mouseX < 350 && mouseY > 160 && mouseY < 230) { //range
    rect(280, 160, 70, 70); //clock
  }
  //POT:
  if (mouseX > 480 && mouseX < 640 && mouseY > 240 && mouseY < 320) {//range
    rect(480, 240, 160, 80); //pot
  }
  //PHONE:
  if (mouseX > 720 && mouseX < 800 && mouseY > 500 && mouseY < 580) {//range
    rect(720, 500, 80, 80); //phone
  }
  
}

//SOUNDS///////////////////////////////////
function mousePressed() {
  
  //TV SOUND:
  if (tv.isLoaded() && mouseX < 100 && mouseY > 230 && mouseY < 380) { //range
    tv.play();//play this sound
    tv.setVolume(0.9); //adjust vol
  }
  //CLOCK SOUND:
  if (clock.isLoaded() && mouseX > 280 && mouseX < 350 && mouseY > 160 && mouseY < 230) { //range
    clock.play();//play this sound
    clock.setVolume(0.42); //adjust vol
  }
  //POT:
  if (pot.isLoaded() && mouseX > 480 && mouseX < 640 && mouseY > 240 && mouseY < 320) {//range
    pot.play();//play this sound
    pot.setVolume(0.33);//adjust vol
  }
  //PHONE:
  if (speech.isLoaded() && mouseX > 720 && mouseX < 800 && mouseY > 500 && mouseY < 580) {//range
    speech.play();//play this sound
    speech.setVolume(6);
  }
}

//TEXT/////////////////////////////////////
function caption() {
  textFont('Helvetica');
  fill(220, 200, 100);//text color
  stroke(20);
  strokeWeight(2.5);
  textSize(24);
  textAlign(CENTER, CENTER);
  text('[hover around to listen]', width*1/2, height*7/8);//'text', x, y, max-x, max-y
} 

//PAUSE ALL SOUNDS/////////////////////////

function doubleClicked() {
  tv.stop();
  clock.stop();
  pot.stop();
  speech.stop();
  
}
