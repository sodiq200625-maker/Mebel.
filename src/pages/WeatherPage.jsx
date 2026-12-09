import { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/catalog.js';
import { cozyAdvice, describeWeather } from '../utils/weather.js';

export default function WeatherPage({ renderCard, onNavigate }) {
  const [query, setQuery] = useState('');
  const [place, setPlace] = useState(null); // { name, country, lat, lon }
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [unit, setUnit] = useState('C');

  const CITY_CHIPS = ['Seoul', 'Moscow', 'London', 'New York', 'Tokyo', 'Paris'];

  const loadForecast = async (p) => {
    try {
      const url =
        'https://api.open-meteo.com/v1/forecast' +
        `?latitude=${p.lat}&longitude=${p.lon}` +
        '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day' +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5';
      const res = await fetch(url);
      if (!res.ok) throw new Error('forecast failed');
      const json = await res.json();
      setPlace(p);
      setData(json);
      setStatus('ready');
    } catch (e) {
      setStatus('error');
      setErrorMsg(
        'We could not reach the weather service. Please check your connection and try again.',
      );
    }
  };

  const searchCity = async (name) => {
    const q = (name !== undefined ? name : query).trim();
    if (!q) return;
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en&format=json`,
      );
      if (!res.ok) throw new Error('geocoding failed');
      const json = await res.json();
      if (!json.results || json.results.length === 0) {
        setStatus('error');
        setErrorMsg(
          `We could not find "${q}". Try the spelling in English or a larger nearby city.`,
        );
        return;
      }
      const r = json.results[0];
      await loadForecast({
        name: r.name,
        country: r.country || '',
        lat: r.latitude,
        lon: r.longitude,
      });
    } catch (e) {
      setStatus('error');
      setErrorMsg(
        'We could not reach the weather service. Please check your connection and try again.',
      );
    }
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setStatus('error');
      setErrorMsg('Your browser does not support location. Please type a city instead.');
      return;
    }
    setStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        loadForecast({
          name: 'Your location',
          country: '',
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        }),
      () => {
        setStatus('error');
        setErrorMsg('Location permission was not given. Please type a city instead.');
      },
      { timeout: 10000 },
    );
  };

  useEffect(() => {
    searchCity('London');
  }, []);

  const temp = (c) => (unit === 'C' ? Math.round(c) : Math.round((c * 9) / 5 + 32));

  const current = data && data.current;
  const info = current ? describeWeather(current.weather_code, current.is_day) : null;
  const advice = current
    ? cozyAdvice({
        feelsC: current.apparent_temperature,
        code: current.weather_code,
        isDay: current.is_day,
      })
    : null;
  const picks = advice
    ? advice.ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean)
    : [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => onNavigate('home')} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium">Cozy Weather</span>
      </nav>

      <div className="max-w-2xl">
        <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
          Live weather
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-1 leading-tight">
          What does today's weather ask for?
        </h1>
        <p className="text-sm text-charcoal-muted mt-3 leading-relaxed">
          Type any city in the world. We read the weather there right now and suggest the furniture
          that suits the day.
        </p>
      </div>

      {/* Search */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          searchCity();
        }}
        className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a city, e.g. Busan, Berlin, Dubai…"
          aria-label="City name"
          className="flex-1 bg-sand border border-taupe rounded-full px-5 py-3 text-sm focus:outline-none focus:border-terracotta"
        />
        <div className="flex gap-3">
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors shadow-md"
          >
            Check weather
          </button>
          <button
            type="button"
            onClick={useMyLocation}
            className="px-4 py-3 rounded-full border border-taupe bg-sand text-xs font-semibold hover:border-terracotta transition-colors"
            title="Use my current location"
          >
            📍 My location
          </button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {CITY_CHIPS.map((city) => (
          <button
            key={city}
            onClick={() => {
              setQuery(city);
              searchCity(city);
            }}
            className="px-3.5 py-1.5 rounded-full bg-sand text-xs font-medium hover:bg-taupe/50 transition-colors"
          >
            {city}
          </button>
        ))}
        <span className="flex-1"></span>
        <div
          className="flex rounded-full border border-taupe overflow-hidden text-xs font-semibold"
          role="group"
          aria-label="Temperature unit"
        >
          <button
            onClick={() => setUnit('C')}
            className={`px-3 py-1.5 ${unit === 'C' ? 'bg-terracotta text-white' : 'bg-sand'}`}
          >
            °C
          </button>
          <button
            onClick={() => setUnit('F')}
            className={`px-3 py-1.5 ${unit === 'F' ? 'bg-terracotta text-white' : 'bg-sand'}`}
          >
            °F
          </button>
        </div>
      </div>

      {/* States */}
      {status === 'loading' && (
        <div className="mt-8 rounded-3xl bg-sand border border-taupe/60 p-10 text-center text-sm text-charcoal-muted animate-pulse">
          Looking up the sky…
        </div>
      )}

      {status === 'error' && (
        <div className="mt-8 rounded-3xl bg-sand border border-terracotta/40 p-8 text-center">
          <p className="text-sm text-charcoal">{errorMsg}</p>
          <button
            onClick={() => searchCity('London')}
            className="mt-3 text-xs font-semibold text-terracotta underline"
          >
            Try London instead
          </button>
        </div>
      )}

      {status === 'ready' && current && (
        <div className="mt-8 animate-fadeIn">
          {/* Current conditions */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 rounded-3xl bg-sand border border-taupe/60 p-6 sm:p-8 shadow-cozy">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-charcoal-muted">
                    Right now in
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                    {place.name}
                    {place.country ? `, ${place.country}` : ''}
                  </h2>
                </div>
                <span className="text-5xl sm:text-6xl" aria-hidden="true">
                  {info.icon}
                </span>
              </div>

              <div className="mt-4 flex items-end gap-4">
                <span className="font-serif text-6xl sm:text-7xl font-medium leading-none">
                  {temp(current.temperature_2m)}°
                </span>
                <div className="pb-1">
                  <p className="text-base font-medium">{info.label}</p>
                  <p className="text-xs text-charcoal-muted">
                    Feels like {temp(current.apparent_temperature)}°{unit}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-cream border border-taupe/40 py-3">
                  <p className="text-[11px] text-charcoal-muted">Humidity</p>
                  <p className="text-sm font-semibold">{current.relative_humidity_2m}%</p>
                </div>
                <div className="rounded-2xl bg-cream border border-taupe/40 py-3">
                  <p className="text-[11px] text-charcoal-muted">Wind</p>
                  <p className="text-sm font-semibold">{Math.round(current.wind_speed_10m)} km/h</p>
                </div>
                <div className="rounded-2xl bg-cream border border-taupe/40 py-3">
                  <p className="text-[11px] text-charcoal-muted">Today</p>
                  <p className="text-sm font-semibold">
                    {temp(data.daily.temperature_2m_min[0])}° /{' '}
                    {temp(data.daily.temperature_2m_max[0])}°
                  </p>
                </div>
              </div>
            </div>

            {/* Cozy index */}
            <div className="lg:col-span-2 rounded-3xl bg-terracotta-soft border border-terracotta/30 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-terracotta">
                  Cozy index
                </p>
                <p className="font-serif text-5xl font-medium mt-1">
                  {advice.score}
                  <span className="text-xl text-charcoal-muted">/100</span>
                </p>
                <div className="h-2 rounded-full bg-cream/80 overflow-hidden mt-3">
                  <div
                    className="h-full bg-terracotta rounded-full transition-all duration-700"
                    style={{ width: `${advice.score}%` }}
                  ></div>
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-serif text-xl font-medium leading-snug">{advice.title}</h3>
                <p className="text-xs text-charcoal-muted leading-relaxed mt-2">{advice.text}</p>
              </div>
            </div>
          </div>

          {/* 5-day forecast */}
          <div className="mt-6 grid grid-cols-5 gap-2 sm:gap-3">
            {data.daily.time.map((day, i) => {
              const d = describeWeather(data.daily.weather_code[i], 1);
              const label =
                i === 0
                  ? 'Today'
                  : new Date(day + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short' });
              return (
                <div
                  key={day}
                  className="rounded-2xl bg-sand border border-taupe/50 py-3 px-1 text-center"
                >
                  <p className="text-[11px] font-semibold text-charcoal-muted">{label}</p>
                  <p className="text-2xl my-1" aria-hidden="true">
                    {d.icon}
                  </p>
                  <p className="text-xs font-semibold">{temp(data.daily.temperature_2m_max[i])}°</p>
                  <p className="text-[11px] text-charcoal-muted">
                    {temp(data.daily.temperature_2m_min[i])}°
                  </p>
                </div>
              );
            })}
          </div>

          {/* Matching furniture */}
          <div className="mt-12">
            <h3 className="font-serif text-2xl font-medium">
              Picked for {place.name === 'Your location' ? 'your weather' : place.name + ' today'}
            </h3>
            <p className="text-xs text-charcoal-muted mt-1 mb-6">
              Matched to the temperature and sky right now.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {picks.map((p) => renderCard(p))}
            </div>
          </div>

          <p className="text-[11px] text-charcoal-light mt-8">Weather data by Open-Meteo.com</p>
        </div>
      )}
    </div>
  );
}

// ============================================================
