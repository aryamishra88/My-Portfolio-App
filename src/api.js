import { conditionEmoji, conditionBg, uvInfo, aqiInfo, moonPhaseLabel, windDir, formatTime, DAYS } from './utils/utils';

const API_KEY = 'ba30c93509d77f6bb1b0d81867de30f3'; // 🔑 Replace with your free key from openweathermap.org
const BASE = 'https://api.openweathermap.org';

export const fetchWeatherData = async (query) => {
  // 1. Current weather (by city name OR coords)
  const currentUrl = typeof query === 'string'
    ? `${BASE}/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`
    : `${BASE}/data/2.5/weather?lat=${query.lat}&lon=${query.lon}&appid=${API_KEY}&units=metric`;

  const currentRes = await fetch(currentUrl);
  if (!currentRes.ok) {
    if (currentRes.status === 404) throw new Error('City not found. Please check the spelling.');
    throw new Error('Failed to fetch weather. Try again.');
  }
  const current = await currentRes.json();
  const { lat, lon } = current.coord;

  // 2. One Call: hourly + daily + UV
  const oneCallRes = await fetch(
    `${BASE}/data/2.5/onecall?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&exclude=minutely,alerts`
  );
  const oneCall = await oneCallRes.json();

  // 3. Air quality
  const aqiRes = await fetch(
    `${BASE}/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
  );
  const aqiData = await aqiRes.json();
  const aqi = aqiData.list?.[0]?.main?.aqi ?? 1;
  const aqiMeta = aqiInfo(aqi);

  // Parse current
  const w = current.weather[0];
  const now = current.dt;
  const isNight = now < current.sys.sunrise || now > current.sys.sunset;
  const pod = isNight ? 'n' : 'd';
  const uvVal = Math.round(oneCall.current?.uvi ?? 0);
  const uvMeta = uvInfo(uvVal);

  // Hourly forecast (next 24 hours)
  const hourly = (oneCall.hourly || []).slice(0, 24).map((h) => ({
    time: new Date((h.dt + current.timezone) * 1000).toUTCString().slice(17, 22),
    temp: Math.round(h.temp),
    emoji: conditionEmoji(h.weather[0].id, 'd'),
    pop: Math.round((h.pop || 0) * 100),
    windSpeed: Math.round(h.wind_speed * 3.6),
    humidity: h.humidity,
  }));

  // Daily forecast (5 days)
  const forecast = [];
  const seen = new Set();
  for (const day of oneCall.daily || []) {
    const d = new Date(day.dt * 1000);
    const label = DAYS[d.getDay()];
    if (!seen.has(label) && forecast.length < 5) {
      seen.add(label);
      forecast.push({
        day: label,
        emoji: conditionEmoji(day.weather[0].id, 'd'),
        condition: day.weather[0].description.replace(/\b\w/g, c => c.toUpperCase()),
        high: Math.round(day.temp.max),
        low: Math.round(day.temp.min),
        pop: Math.round((day.pop || 0) * 100),
        uvi: Math.round(day.uvi),
        moonPhase: moonPhaseLabel(day.moon_phase),
      });
    }
  }

  // Weather alerts (if any)
  const alerts = (oneCall.alerts || []).map(a => ({
    event: a.event,
    description: a.description?.slice(0, 200),
    start: new Date(a.start * 1000).toLocaleString(),
    end: new Date(a.end * 1000).toLocaleString(),
  }));

  return {
    city: current.name,
    country: current.sys.country,
    lat, lon,
    temp: Math.round(current.main.temp),
    feelsLike: Math.round(current.main.feels_like),
    tempMin: Math.round(current.main.temp_min),
    tempMax: Math.round(current.main.temp_max),
    condition: w.description.replace(/\b\w/g, c => c.toUpperCase()),
    conditionId: w.id,
    emoji: conditionEmoji(w.id, pod),
    bgType: conditionBg(w.id),
    humidity: current.main.humidity,
    windSpeed: Math.round(current.wind.speed * 3.6),
    windDeg: current.wind.deg || 0,
    windDirection: windDir(current.wind.deg || 0),
    windGust: current.wind.gust ? Math.round(current.wind.gust * 3.6) : null,
    visibility: (current.visibility / 1000).toFixed(1),
    pressure: current.main.pressure,
    dewPoint: Math.round(oneCall.current?.dew_point ?? current.main.temp - (100 - current.main.humidity) / 5),
    cloudiness: current.clouds.all,
    uvIndex: uvVal,
    uvLabel: uvMeta.label,
    uvColor: uvMeta.color,
    sunrise: formatTime(current.sys.sunrise, current.timezone),
    sunset: formatTime(current.sys.sunset, current.timezone),
    moonPhase: moonPhaseLabel(oneCall.daily?.[0]?.moon_phase ?? 0.5),
    airQuality: aqiMeta.label,
    aqiColor: aqiMeta.color,
    aqi,
    hourly,
    forecast,
    alerts,
    humidityPct: current.main.humidity,
    windPct: Math.min(100, Math.round((current.wind.speed * 3.6) / 120 * 100)),
    uvPct: Math.min(100, Math.round((uvVal / 11) * 100)),
    visPct: Math.min(100, Math.round((current.visibility / 10000) * 100)),
    isNight,
    timezone: current.timezone,
  };
};