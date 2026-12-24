let video;                          // camera image
let siniflandirici;                 // model variable
let etiket = "Loading model...";  // label on the screen
let guven = 0;                      // confidence value
function preload() {                // loads before starting
  // loads the ready-made model
  siniflandirici = ml5.imageClassifier("MobileNet");
}
function setup() {                  // runs once
  createCanvas(640, 520);           // leaves a text area at the bottom
  video = createCapture(VIDEO);     // turns on the camera
  video.size(640, 480);             // image size
  video.hide();                     // hides the separate video
  textSize(18);                     // text size
  // classifies the image
  siniflandirici.classify(video, sonucGeldi);
}
function sonucGeldi(hata, sonuclar) {  // runs when the result arrives
  if (hata) {                       // is there an error?
    console.error(hata);            // writes the error to the console
    return;                         // exits the function
  }
  etiket = sonuclar[0].label;       // best prediction
  guven  = sonuclar[0].confidence;  // confidence of the prediction
  // ask again: continuous prediction
  siniflandirici.classify(video, sonucGeldi);
}
function draw() {                   // runs continuously
  image(video, 0, 0);               // draws the image
  noStroke();                       // removes the outline
  fill(0);                          // black fill
  rect(0, 480, width, 40);          // bottom strip
  fill(255);                        // white text
  if (guven < 0.5) {                // not sure?
    text("I am not sure...", 10, 507);  // writes a warning
  } else {
    // label and percentage
    text(etiket + "   (" + nf(guven * 100, 2, 1) + "%)", 10, 507);
  }
}
