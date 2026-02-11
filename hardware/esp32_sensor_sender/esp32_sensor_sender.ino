#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

// ================= WIFI =================
const char* ssid = "ZTE-zG49Xy";
const char* password = "udrd2s5c";
const char* serverUrl = "http://192.168.1.6:5000/api/sensors";

// ============== PIN SETUP ==============
#define DHTPIN 27      // D27
#define DHTTYPE DHT11
#define SOIL_PIN 13    // D13 (ADC)

// ============== OBJECTS ==============
DHT dht(DHTPIN, DHTTYPE);

// ======= CALIBRATION VALUES (CHANGE AFTER TEST) =======
int airValue   = 3800;  // probe in air
int waterValue = 900;   // probe in water

void setup() {
  Serial.begin(9600);   // <<< STABLE SERIAL
  delay(1000);

  dht.begin();

  analogReadResolution(12);
  analogSetAttenuation(ADC_11db);

  Serial.println("Starting ESP32...");

  // Connect WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConnected!");
  Serial.print("ESP32 IP: ");
  Serial.println(WiFi.localIP());
}

void loop() {

  if (WiFi.status() == WL_CONNECTED) {

    // ===== Read DHT11 =====
    float humidity = dht.readHumidity();
    float temperature = dht.readTemperature();

    if (isnan(humidity) || isnan(temperature)) {
      Serial.println("DHT read failed!");
      delay(2000);
      return;
    }

    // ===== Read Soil Moisture =====
    int soilRaw = analogRead(SOIL_PIN);
    float soilMoisture = map(soilRaw, airValue, waterValue, 0, 100);
    soilMoisture = constrain(soilMoisture, 0, 100);

    Serial.print("Raw Soil: ");
    Serial.print(soilRaw);
    Serial.print(" | Moisture %: ");
    Serial.println(soilMoisture);

    // ===== Create JSON =====
    String jsonPayload = "{";
    jsonPayload += "\"soilMoisture\":" + String(soilMoisture) + ",";
    jsonPayload += "\"temperature\":" + String(temperature) + ",";
    jsonPayload += "\"humidity\":" + String(humidity);
    jsonPayload += "}";

    Serial.println("Sending: " + jsonPayload);

    // ===== HTTP POST =====
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    int httpCode = http.POST(jsonPayload);

    if (httpCode > 0) {
      Serial.print("HTTP Response: ");
      Serial.println(httpCode);
      Serial.println(http.getString());
    } else {
      Serial.print("HTTP Error: ");
      Serial.println(httpCode);
    }

    http.end();
  }
  else {
    Serial.println("WiFi Disconnected");
  }

  Serial.println("---------------------------");
  delay(10000);
}
