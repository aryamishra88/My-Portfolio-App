export const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export const conditionEmoji = (id, pod = 'd') => {
  if (id >= 200 && id < 300) return '⛈️';
  if (id >= 300 && id < 400) return '🌦️';
  if (id >= 500 && id < 600) return '🌧️';
  if (id >= 600 && id < 700) return '❄️';
  if (id >= 700 && id < 800) return '🌫️';
  if (id === 800) return pod === 'n' ? '🌙' : '☀️';
  if (id === 801) return pod === 'n' ? '🌙' : '🌤️';
  if (id <= 803) return '⛅';
  return '☁️';
};

export const conditionBg = (id) => {
  if (id >= 200 && id < 300) return 'storm';
  if (id >= 300 && id < 600) return 'rain';
  if (id >= 600 && id < 700) return 'snow';
  if (id >= 700 && id < 800) return 'fog';
  if (id === 800) return 'clear';
  return 'cloudy';
};

export const uvInfo = (uv) => {
  if (uv <= 2) return { label: 'Low', color: '#22c55e' };
  if (uv <= 5) return { label: 'Moderate', color: '#eab308' };
  if (uv <= 7) return { label: 'High', color: '#f97316' };
  if (uv <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#7c3aed' };
};

export const aqiInfo = (aqi) => {
  const map = {
    1: { label: 'Good', color: '#22c55e' },
    2: { label: 'Fair', color: '#84cc16' },
    3: { label: 'Moderate', color: '#eab308' },
    4: { label: 'Poor', color: '#f97316' },
    5: { label: 'Very Poor', color: '#ef4444' },
  };
  return map[aqi] || { label: 'Unknown', color: '#94a3b8' };
};

export const moonPhaseLabel = (phase) => {
  if (phase === 0 || phase === 1) return 'New Moon 🌑';
  if (phase < 0.25) return 'Waxing Crescent 🌒';
  if (phase === 0.25) return 'First Quarter 🌓';
  if (phase < 0.5) return 'Waxing Gibbous 🌔';
  if (phase === 0.5) return 'Full Moon 🌕';
  if (phase < 0.75) return 'Waning Gibbous 🌖';
  if (phase === 0.75) return 'Last Quarter 🌗';
  return 'Waning Crescent 🌘';
};

export const windDir = (deg) =>
  ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'][
    Math.round(deg / 22.5) % 16
  ];

export const formatTime = (unix, tz) => {
  const d = new Date((unix + tz) * 1000);
  let h = d.getUTCHours(), m = d.getUTCMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2,'0')} ${ampm}`;
};

export const toF = (c) => Math.round(c * 9/5 + 32);
export const tempStr = (c, unit) => unit === 'F' ? `${toF(c)}°F` : `${Math.round(c)}°C`;
export const speedStr = (kmh, unit) => unit === 'F' ? `${Math.round(kmh * 0.621)} mph` : `${Math.round(kmh)} km/h`;