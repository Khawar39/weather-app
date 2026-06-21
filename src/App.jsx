import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import LoadingMessage from './components/LoadingMessage';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';
import { getWeatherInfo } from './utils/weatherCodes';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError('Please enter a city name.');
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      const geocodingUrl = `${import.meta.env.VITE_GEOCODING_API_URL}?name=${encodeURIComponent(
        trimmedCity
      )}&count=1&language=en&format=json`;

      const locationResponse = await fetch(geocodingUrl);

      if (!locationResponse.ok) {
        throw new Error('Unable to search for that city. Please try again.');
      }

      const locationData = await locationResponse.json();

      if (!locationData.results || locationData.results.length === 0) {
        throw new Error('City not found. Please check the spelling and try again.');
      }

      const location = locationData.results[0];

      const weatherUrl = `${import.meta.env.VITE_WEATHER_API_URL}?latitude=${
        location.latitude
      }&longitude=${
        location.longitude
      }&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

      const weatherResponse = await fetch(weatherUrl);

      if (!weatherResponse.ok) {
        throw new Error('Unable to get weather data. Please try again.');
      }

      const weatherResult = await weatherResponse.json();
      const currentWeather = weatherResult.current;
      const weatherInfo = getWeatherInfo(currentWeather.weather_code);

      setWeatherData({
        city: location.name,
        country: location.country,
        countryCode: location.country_code,
        region: location.admin1,
        temperature: Math.round(currentWeather.temperature_2m),
        condition: weatherInfo.condition,
        icon: weatherInfo.icon,
        humidity: currentWeather.relative_humidity_2m,
        windSpeed: currentWeather.wind_speed_10m,
        time: currentWeather.time
      });
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app">
      <section className="weather-shell">
        <div className="hero-panel">
          <div className="hero-content">
            <p className="eyebrow">Live Weather</p>
            <h1>Find the forecast for any city.</h1>
            <p className="hero-text">
              Search a location to see real-time weather details in a clean,
              modern dashboard.
            </p>

            <SearchBar onSearch={handleSearch} loading={loading} />

            <div className="popular-searches">
              <p>Try searching:</p>
              <div>
                <button type="button" onClick={() => handleSearch('London')}>
                  London
                </button>
                <button type="button" onClick={() => handleSearch('Karachi')}>
                  Karachi
                </button>
                <button type="button" onClick={() => handleSearch('Tokyo')}>
                  Tokyo
                </button>
              </div>
            </div>
          </div>

          <Footer />
        </div>

        <div className="results-panel">
          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>

          {loading && <LoadingMessage />}

          {error && !loading && <ErrorMessage message={error} />}

          {weatherData && !loading && !error && (
            <WeatherCard weather={weatherData} />
          )}

          {!weatherData && !loading && !error && (
            <div className="empty-weather">
              <span>☁️</span>
              <h2>Weather details will appear here</h2>
              <p>Enter a city name to load current conditions.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
