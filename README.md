# AgriAdvisor - Smart Agritech Advisory System

AgriAdvisor is a smart web application designed to help farmers make informed decisions about their crops. It provides real-time recommendations based on soil health, weather conditions, and crop data, integrating IoT sensor data for precise advisory.

## Features

-   **Dashboard**: Overview of current environmental conditions (Soil Moisture, Temperature, Humidity).
-   **Advisory System**: Customized recommendations for irrigation, fertilization, and pest control based on real-time data and user inputs.
-   **Automatic Location Detection**: Uses browser Geolocation API to instantly fetch field location.
-   **IoT Integration**: Receives real-time data from ESP32-based sensors (Soil Moisture, DHT11).
-   **Expert System Logic**: Backend rule engine to process inputs and generate actionable advice.

## Project Structure

-   `client/`: React-based frontend application (Vite).
-   `server/`: Node.js/Express backend with API endpoints and rule engine.
-   `hardware/`: ESP32 Arduino code for sensor data transmission.
-   `docs/`: Project documentation and artifacts.

## Prerequisites

-   **Node.js**: v14 or higher.
-   **ESP32 Development Board**: With DHT11 and capacitive soil moisture sensor.
-   **WiFi Connection**: For ESP32 and local server communication.

## Installation & Setup

### 1. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
node index.js
```
The server will start on `http://localhost:5000`.

### 2. Frontend Setup
Navigate to the client directory and install dependencies:
```bash
cd client
npm install
npm run dev
```
The frontend will be available at `http://localhost:5173`.

### 3. Hardware Setup (ESP32)
1.  Open `hardware/esp32_sensor_sender/esp32_sensor_sender.ino` in Arduino IDE.
2.  Update the **WiFi Credentials** (SSID/Password).
3.  Update the **Server URL** to point to your computer's IP address:
    ```cpp
    const char* serverUrl = "http://YOUR_COMPUTER_IP:5000/api/sensors";
    ```
4.  Upload the code to your ESP32.

> **Note**: Ensure your computer and ESP32 are on the same WiFi network. Use `ipconfig` (Windows) or `ifconfig` (Mac/Linux) to find your computer's IP.

## Usage

1.  Start both backend and frontend servers.
2.  Open the web application.
3.  Go to the **Advisory** page.
4.  Use "📍 Only" to auto-fill your location.
5.  Fill in crop details and click "Get Recommendations".
6.  View the generated advice based on the latest sensor readings.

## API Endpoints

-   `POST /api/sensors`: Receives sensor data (JSON).
-   `POST /api/recommendations`: improved logic for generating farming advice.

## Context for Development

This project was developed with the assistance of an AI agent. Relevant context files including task lists and implementation plans are stored in the `docs/` folder for reference.
