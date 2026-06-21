import { useState } from 'react';

function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label htmlFor="city">Search city</label>

      <div className="search-row">
        <span className="search-icon">⌕</span>

        <input
          id="city"
          type="text"
          value={city}
          placeholder="Example: Dubai"
          onChange={(event) => setCity(event.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Loading' : 'Get Weather'}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
