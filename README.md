# Weather Search App

A clean and responsive weather search application built with **Vite**, **React.js**, **JavaScript**, and **plain CSS**.

Users can search for a city and view current weather information such as temperature, weather condition, humidity, wind speed, country, and a weather icon. The project is beginner-friendly and demonstrates API integration, loading states, error handling, and form validation.

## Features

- Search for current weather by city name
- Display city name and country
- Display current temperature in Celsius
- Display weather condition
- Display humidity
- Display wind speed
- Display a weather icon based on weather condition
- Show a loading state while fetching data
- Show an error message for invalid city names
- Validate empty input
- Modern split-screen weather dashboard layout
- Beginner-friendly component structure

## Tech Stack

- Vite
- React.js
- JavaScript
- Plain CSS
- Open-Meteo API

## API Used

This project uses the **Open-Meteo API**.

Open-Meteo does not require an API key, which makes it a good option for beginner portfolio projects.

The app uses two endpoints:

1. **Geocoding API**  
   Converts a city name into latitude and longitude.

2. **Forecast API**  
   Uses latitude and longitude to fetch current weather data.

## Project Structure

```txt
weather-search-app/
├── index.html
├── package.json
├── README.md
├── .env.example
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── SearchBar.jsx
    │   ├── WeatherCard.jsx
    │   ├── LoadingMessage.jsx
    │   ├── ErrorMessage.jsx
    │   └── Footer.jsx
    └── utils/
        └── weatherCodes.js
```

## Screenshot

![Weather Search App Screenshot](./screenshots/screenshot.png)

## Live Demo

Live demo: [https://khawar-weather-app.netlify.app/](https://khawar-weather-app.netlify.app/)

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/weather-search-app.git
```

Navigate into the project folder:

```bash
cd weather-search-app
```

Install dependencies:

```bash
npm install
```

## Environment Variable Setup

Create a `.env` file in the root of the project.

You can copy the example file:

```bash
cp .env.example .env
```

Your `.env` file should contain:

```env
VITE_WEATHER_API_URL=https://api.open-meteo.com/v1/forecast
VITE_GEOCODING_API_URL=https://geocoding-api.open-meteo.com/v1/search
```

This project uses Open-Meteo, so no secret API key is required. The `.env` file is used to keep API URLs separate from the main React code.

Important: in Vite, environment variables that need to be used in the browser must start with `VITE_`.

## Run Locally

Start the development server:

```bash
npm run dev
```

Open the app in your browser:

```txt
http://localhost:5173
```

## Usage

1. Enter a city name in the search field.
2. Click the **Search** button.
3. Wait for the weather data to load.
4. View the current temperature, condition, humidity, wind speed, country, and weather icon.
5. Try an invalid city name to see the error state.
6. Try submitting an empty input to see validation.

## What I Learned

While building this project, I practiced:

- Creating a React app with Vite
- Building reusable components
- Managing state with the `useState` hook
- Fetching data with `fetch` and `async/await`
- Handling loading and error states
- Validating form input
- Reading environment variables with `import.meta.env`
- Using a geocoding API before fetching weather data
- Creating a polished split-screen responsive UI with plain CSS

## Future Improvements

- Add a recent searches list
- Add a five-day forecast
- Add Fahrenheit and Celsius toggle
- Add dark mode
- Show more weather details
- Improve city search with multiple location results
- Save the last searched city in localStorage

## Author

Created by `Khawar Hussain`.
