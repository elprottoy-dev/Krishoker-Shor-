
#include <WiFi.h>
#include <HTTPClient.h>

const char* ssid = "YOUR_WIFI";
const char* password = "YOUR_PASS";

const char* serverURL = "http://YOUR_SERVER/api/data";

int soilPin = 34;
int tempPin = 35;

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) { delay(500); }

  pinMode(soilPin, INPUT);
  pinMode(tempPin, INPUT);
}

void loop() {
  int soil = analogRead(soilPin);
  int temp = analogRead(tempPin);

  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverURL);
    http.addHeader("Content-Type", "application/json");

    String payload = "{\"soil\": " + String(soil) + ", \"temp\": " + String(temp) + "}";
    http.POST(payload);
    http.end();
  }
  delay(60000);
}
