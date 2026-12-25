'use strict';

/**
 * BetterSanManuel — Live Weather Forecast & Street Map
 * Centered on San Manuel, Tarlac (15.7975° N, 120.6072° E · ZIP 2309).
 */
(function initWeatherMap() {
  const LAT = 15.7975;
  const LON = 120.6072;

  const tempEl = document.getElementById('weather-card-temp');
  const descEl = document.getElementById('weather-card-desc');
  const windEl = document.getElementById('weather-card-wind');
  const humidityEl = document.getElementById('weather-card-humidity');
  const forecastEl = document.getElementById('weather-daily-forecast');

  const WMO = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    51: 'Light drizzle',
    61: 'Light rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    80: 'Rain showers',
    95: 'Thunderstorm',
  };

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=4&timezone=Asia%2FManila`;

  fetch(url)
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !data.current) return;
      if (tempEl) tempEl.textContent = `${Math.round(data.current.temperature_2m)}°C`;
      if (descEl) descEl.textContent = WMO[data.current.weather_code] || 'Fair weather';
      if (windEl) windEl.textContent = `${data.current.wind_speed_10m} km/h`;
      if (humidityEl) humidityEl.textContent = `${data.current.relative_humidity_2m}%`;

      if (forecastEl && data.daily && Array.isArray(data.daily.time)) {
        forecastEl.textContent = '';
        data.daily.time.forEach((dayStr, i) => {
          const row = document.createElement('div');
          row.style.display = 'flex';
          row.style.justifyContent = 'space-between';
          row.style.padding = '0.45rem 0';
          row.style.borderBottom = '1px solid #d6e4dc';
          row.style.fontSize = '0.86rem';

          const dateSpan = document.createElement('span');
          dateSpan.textContent = i === 0 ? 'Today' : dayStr;
          const tempSpan = document.createElement('strong');
          tempSpan.className = 'tabular-nums';
          const hi = Math.round(data.daily.temperature_2m_max[i]);
          const lo = Math.round(data.daily.temperature_2m_min[i]);
          const rain = data.daily.precipitation_probability_max[i];
          tempSpan.textContent = `${lo}°–${hi}°C · ${rain}% rain`;

          row.appendChild(dateSpan);
          row.appendChild(tempSpan);
          forecastEl.appendChild(row);
        });
      }
    })
    .catch(() => {
      if (descEl) descEl.textContent = 'Live forecast unavailable offline';
    });
})();
