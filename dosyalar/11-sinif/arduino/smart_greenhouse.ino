// Smart Greenhouse - Grade 10 Arduino project
// Sensors: DHT11 (temperature/humidity), soil moisture sensor, LDR (light), button
// Outputs: fan (relay), water pump (relay), LED strip, buzzer

#include <DHT.h>

#define DHT_PIN     2    // temperature and humidity sensor
#define BUTTON_PIN  3    // manual watering button
#define FAN_PIN     5    // fan relay
#define PUMP_PIN    6    // pump relay
#define LED_PIN     9    // grow light
#define BUZZER_PIN  10   // warning sound
#define SOIL_PIN    A0   // soil moisture sensor
#define LDR_PIN     A1   // light sensor

DHT dht(DHT_PIN, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(FAN_PIN, OUTPUT);
  pinMode(PUMP_PIN, OUTPUT);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  float temperature = dht.readTemperature();  // °C
  float humidity = dht.readHumidity();        // %
  int soil = analogRead(SOIL_PIN);            // 0 = wet, 1023 = dry
  int light = analogRead(LDR_PIN);            // 0 = dark, 1023 = bright
  bool buttonPressed = digitalRead(BUTTON_PIN) == LOW;

  // If the temperature goes above 30 degrees, turn on the fan
  if (temperature > 30) {
    digitalWrite(FAN_PIN, HIGH);
  } else {
    digitalWrite(FAN_PIN, LOW);
  }

  // If the soil is dry or the button is pressed, run the pump
  if (soil > 700 || buttonPressed) {
    digitalWrite(PUMP_PIN, HIGH);
  } else {
    digitalWrite(PUMP_PIN, LOW);
  }

  // If it is dark, turn on the grow light
  if (light < 300) {
    analogWrite(LED_PIN, 200);
  } else {
    analogWrite(LED_PIN, 0);
  }

  // If the air is very humid, also run the fan
  if (humidity > 85) {
    digitalWrite(FAN_PIN, HIGH);
  }

  // If the temperature drops below 5 degrees, sound a warning
  if (temperature < 5) {
    tone(BUZZER_PIN, 1000, 300);
  }

  Serial.print("Temperature: "); Serial.print(temperature);
  Serial.print("  Humidity: "); Serial.print(humidity);
  Serial.print("  Soil: "); Serial.print(soil);
  Serial.print("  Light: "); Serial.println(light);

  delay(1000);   // measure again every second
}
