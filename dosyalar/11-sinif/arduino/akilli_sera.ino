// Akıllı Sera - 10. sınıf Arduino projesi
// Sensörler: DHT11 (sıcaklık/nem), toprak nem sensörü, LDR (ışık), buton
// Çıkışlar: fan (röle), su pompası (röle), LED şerit, buzzer

#include <DHT.h>

#define DHT_PIN     2    // sıcaklık ve nem sensörü
#define BUTON_PIN   3    // elle sulama butonu
#define FAN_PIN     5    // fan rölesi
#define POMPA_PIN   6    // pompa rölesi
#define LED_PIN     9    // bitki lambası
#define BUZZER_PIN  10   // uyarı sesi
#define TOPRAK_PIN  A0   // toprak nem sensörü
#define LDR_PIN     A1   // ışık sensörü

DHT dht(DHT_PIN, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
  pinMode(BUTON_PIN, INPUT_PULLUP);
  pinMode(FAN_PIN, OUTPUT);
  pinMode(POMPA_PIN, OUTPUT);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  float sicaklik = dht.readTemperature();   // °C
  float nem = dht.readHumidity();           // %
  int toprak = analogRead(TOPRAK_PIN);      // 0 = ıslak, 1023 = kuru
  int isik = analogRead(LDR_PIN);           // 0 = karanlık, 1023 = aydınlık
  bool butonBasili = digitalRead(BUTON_PIN) == LOW;

  // Sıcaklık 30 dereceyi geçerse fanı çalıştır
  if (sicaklik > 30) {
    digitalWrite(FAN_PIN, HIGH);
  } else {
    digitalWrite(FAN_PIN, LOW);
  }

  // Toprak kuruysa veya butona basıldıysa pompayı çalıştır
  if (toprak > 700 || butonBasili) {
    digitalWrite(POMPA_PIN, HIGH);
  } else {
    digitalWrite(POMPA_PIN, LOW);
  }

  // Ortam karanlıksa bitki lambasını yak
  if (isik < 300) {
    analogWrite(LED_PIN, 200);
  } else {
    analogWrite(LED_PIN, 0);
  }

  // Hava çok nemliyse fanı da çalıştır
  if (nem > 85) {
    digitalWrite(FAN_PIN, HIGH);
  }

  // Sıcaklık 5 derecenin altına düşerse uyarı ver
  if (sicaklik < 5) {
    tone(BUZZER_PIN, 1000, 300);
  }

  Serial.print("Sicaklik: "); Serial.print(sicaklik);
  Serial.print("  Nem: "); Serial.print(nem);
  Serial.print("  Toprak: "); Serial.print(toprak);
  Serial.print("  Isik: "); Serial.println(isik);

  delay(1000);   // her saniye tekrar ölç
}
