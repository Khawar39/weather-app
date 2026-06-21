function WeatherCard({ weather }) {
  return (
    <article className="weather-card">
      <div className="location-row">
        <div>
          <p className="location-label">Current weather</p>
          <h2>
            {weather.city}
            <span>{weather.countryCode}</span>
          </h2>
          {weather.region && <p className="region">{weather.region}</p>}
        </div>

        <div className="weather-badge">
          <span>{weather.icon}</span>
        </div>
      </div>

      <div className="temperature-row">
        <p>{weather.temperature}</p>
        <span>°C</span>
      </div>

      <p className="condition">{weather.condition}</p>

      <div className="weather-details">
        <div className="detail-card">
          <span>🌍</span>
          <p>Country</p>
          <strong>{weather.country}</strong>
        </div>

        <div className="detail-card">
          <span>💧</span>
          <p>Humidity</p>
          <strong>{weather.humidity}%</strong>
        </div>

        <div className="detail-card">
          <span>💨</span>
          <p>Wind</p>
          <strong>{weather.windSpeed} km/h</strong>
        </div>
      </div>

      <p className="updated-time">
        Updated {new Date(weather.time).toLocaleString()}
      </p>
    </article>
  );
}

export default WeatherCard;
