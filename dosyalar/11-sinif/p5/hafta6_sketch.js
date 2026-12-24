let video;                          // kamera görüntüsü
let siniflandirici;                 // model değişkeni
let etiket = "Model yükleniyor...";  // ekrandaki etiket
let guven = 0;                      // güven değeri
function preload() {                // başlamadan önce yükler
  // hazır modeli yükler
  siniflandirici = ml5.imageClassifier("MobileNet");
}
function setup() {                  // bir kez çalışır
  createCanvas(640, 520);           // alta yazı alanı bırakır
  video = createCapture(VIDEO);     // kamerayı açar
  video.size(640, 480);             // görüntü boyutu
  video.hide();                     // ayrı görüntüyü gizler
  textSize(18);                     // yazı boyutu
  // görüntüyü sınıflandırır
  siniflandirici.classify(video, sonucGeldi);
}
function sonucGeldi(hata, sonuclar) {  // sonuç gelince çalışır
  if (hata) {                       // hata var mı?
    console.error(hata);            // hatayı konsola yazar
    return;                         // fonksiyondan çıkar
  }
  etiket = sonuclar[0].label;       // en iyi tahmin
  guven  = sonuclar[0].confidence;  // tahminin güveni
  // tekrar sor: sürekli tahmin
  siniflandirici.classify(video, sonucGeldi);
}
function draw() {                   // sürekli çalışır
  image(video, 0, 0);               // görüntüyü çizer
  noStroke();                       // kenar çizgisini kaldırır
  fill(0);                          // siyah dolgu
  rect(0, 480, width, 40);          // alt şerit
  fill(255);                        // beyaz yazı
  if (guven < 0.5) {                // emin değil mi?
    text("Emin değilim...", 10, 507);  // uyarı yazar
  } else {
    // etiket ve yüzde
    text(etiket + "   (%" + nf(guven * 100, 2, 1) + ")", 10, 507);
  }
}
