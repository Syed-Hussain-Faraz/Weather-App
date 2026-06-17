# Weather App

A modern weather application built with React and Vite that provides real-time weather information for cities around the world using the OpenWeather API.

This app allows users to search any city and instantly view current weather conditions, temperature, humidity, wind speed, pressure, visibility, and localized date and time information through a clean, responsive interface.

---

## Screenshots

![Weather App Screenshot](./screenshots/weatherapp.png)

---

## Features

### City-Based Weather Search

* Search weather information for cities worldwide
* Fast API-powered weather retrieval
* Search using either:

  * Search button
  * Enter key

### Comprehensive Weather Information

The application displays:

* Current temperature
* Feels-like temperature
* Weather condition description
* Humidity
* Wind speed
* Atmospheric pressure
* Visibility distance
* City and country information

### Local Time & Date Conversion

The app converts timezone information returned by the OpenWeather API into localized:

* Time
* Date

This allows users to view weather information in the context of the city's local timezone rather than their own.

### Dynamic Weather Icons

Weather conditions are mapped to custom icons including:

* Clear
* Rain
* Thunderstorm
* Snow
* Clouds
* Drizzle
* Mist / Fog / Haze
* Other atmospheric conditions

### Error Handling

The application gracefully handles:

* Empty search requests
* Invalid city names
* API response errors
* Network connectivity failures

### Responsive User Interface

* Mobile-friendly layout
* Responsive sizing
* Glassmorphism design
* Modern gradient background
* Smooth hover interactions

---

## Tech Stack

### Frontend

* React
* Vite
* JavaScript (ES6+)

### Styling

* CSS Modules
* Flexbox
* Responsive Design

### External Services

* OpenWeather API

### Libraries

* React Icons

---

## Project Structure

```text
src/
│
├── images/
│   ├── sun.png
│   ├── rain.png
│   ├── snow.png
│   ├── thunder.png
│   ├── clouds.png
│   ├── drizzle.png
│   └── mist.png
│
├── App.jsx
├── styles.module.css
├── index.css
└── main.jsx
```

---

## How It Works

### 1. User Search

The user enters a city name and submits the search.

### 2. API Request

The application sends a request to the OpenWeather Current Weather API and retrieves real-time weather information for the requested city.

### 3. Data Processing

Weather data returned from the API is processed to extract:

* Temperature
* Weather conditions
* Humidity
* Wind speed
* Pressure
* Visibility
* Timezone information

### 4. UI Rendering

The interface updates dynamically and displays weather information along with an appropriate weather icon.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Syed-Hussain-Faraz/Weather-App.git
```

### Navigate to Project

```bash
cd Weather-App
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

### Run Development Server

```bash
npm run dev
```

---

## Environment Variables

Required environment variables:

| Variable             | Description         |
| -------------------- | ------------------- |
| VITE_WEATHER_API_KEY | OpenWeather API key |

---

## Key React Concepts Demonstrated

This project demonstrates practical usage of:

* React Hooks (`useState`)
* Conditional Rendering
* Event Handling
* Controlled Components
* Async/Await
* API Integration
* Component-Based UI Development
* Environment Variables
* CSS Modules

---

## Future Improvements

Potential future enhancements include:

* 5-Day Forecast
* Hourly Forecasts
* Geolocation Support
* Temperature Unit Conversion (°C / °F)
* Weather Maps
* Sunrise & Sunset Information
* Search History
* Dark Mode
* Loading Indicators

---

## Acknowledgements

* OpenWeather API for weather data
* React Icons for iconography
* React
* Vite

---

## Author

Built by Syed Hussain Faraz

GitHub: @Syed-Hussain-Faraz
