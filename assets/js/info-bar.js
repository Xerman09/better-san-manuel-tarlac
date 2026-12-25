'use strict';

/**
 * BetterSanManuel Real-Time Info Bar
 * Live PHT clock (Asia/Manila), live Open-Meteo weather for San Manuel, Tarlac,
 * and live PHP exchange rates via open.er-api.com.
 */
(function initInfoBar() {
  const SANMANUEL_LAT = 15.7975;
  const SANMANUEL_LON = 120.6072;

  const clockEl = document.getElementById('info-bar-clock');
  const weatherEl = document.getElementById('info-bar-weather');
  const fxEl = document.getElementById('info-bar-fx');

  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(now);
      clockEl.textContent = `${formatted} PHT`;
    } catch (_) {
      clockEl.textContent = new Date().toLocaleTimeString();
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  const WMO_LABELS = {
    0: 'Clear',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    51: 'Light drizzle',
    61: 'Light rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    80: 'Rain showers',
    95: 'Thunderstorm',
  };

  if (weatherEl) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${SANMANUEL_LAT}&longitude=${SANMANUEL_LON}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FManila`;
    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.current) return;
        const temp = Math.round(data.current.temperature_2m);
        const hum = data.current.relative_humidity_2m;
        const label = WMO_LABELS[data.current.weather_code] || 'Fair';
        weatherEl.textContent = `San Manuel, Tarlac: ${temp}°C · ${label} (${hum}% RH)`;
      })
      .catch(() => {
        weatherEl.textContent = 'San Manuel, Tarlac: Weather offline';
      });
  }

  if (fxEl) {
    fetch('https://open.er-api.com/v6/latest/PHP')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.rates || !data.rates.USD) return;
        const phpPerUsd = (1 / data.rates.USD).toFixed(2);
        const phpPerEur = data.rates.EUR ? (1 / data.rates.EUR).toFixed(2) : null;
        fxEl.textContent = phpPerEur
          ? `FX: 1 USD = ₱${phpPerUsd} · 1 EUR = ₱${phpPerEur}`
          : `FX: 1 USD = ₱${phpPerUsd}`;
      })
      .catch(() => {
        fxEl.textContent = 'FX: Live rates unavailable';
      });
  }
})();
