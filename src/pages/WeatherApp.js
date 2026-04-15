import { useState, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherBackground from '../WeatherBackground';
import HourlyForecast from '../HourlyForecast';
import DailyForecast from '../DailyForecast';
import WeatherDetails from '../components/WeatherDetails';
import { fetchWeatherData } from '../api';
import { tempStr, speedStr } from '../utils/utils';

const bgGradients = {
  clear:  { day: 'linear-gradient(160deg,#0f2a5e 0%,#1a4a8a 50%,#0d1b3e 100%)', night: 'linear-gradient(160deg,#020818 0%,#0a0f2e 50%,#050a1a 100%)' },
  rain:   { day: 'linear-gradient(160deg,#0a1520 0%,#1a2a40 50%,#0d1b2a 100%)', night: 'linear-gradient(160deg,#050a10 0%,#0d1520 50%,#030708 100%)' },
  storm:  { day: 'linear-gradient(160deg,#0a0e18 0%,#151a28 50%,#080c18 100%)', night: 'linear-gradient(160deg,#050710 0%,#0a0e18 50%,#030508 100%)' },
  snow:   { day: 'linear-gradient(160deg,#1a2a40 0%,#2a3a55 50%,#151f35 100%)', night: 'linear-gradient(160deg,#080c18 0%,#0e1428 50%,#060a14 100%)' },
  fog:    { day: 'linear-gradient(160deg,#1a1f2e 0%,#252c40 50%,#12172a 100%)', night: 'linear-gradient(160deg,#0a0c12 0%,#121520 50%,#080a10 100%)' },
  cloudy: { day: 'linear-gradient(160deg,#0e1528 0%,#1a2440 50%,#0a1020 100%)', night: 'linear-gradient(160deg,#060810 0%,#0d1120 50%,#040608 100%)' },
};

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('C'); // 'C' or 'F'
  const [theme, setTheme] = useState('dark'); // 'dark' or 'light'

  const load = useCallback(async (query) => {
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const data = await fetchWeatherData(query);
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGeolocate = () => {
    if (!navigator.geolocation) { setError('Geolocation is not supported by your browser.'); return; }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setGeoLoading(false); load({ lat: pos.coords.latitude, lon: pos.coords.longitude }); },
      () => { setGeoLoading(false); setError('Unable to retrieve your location.'); }
    );
  };

  const bgType = weather?.bgType || 'clear';
  const isNight = weather?.isNight || false;
  const grad = bgGradients[bgType]?.[isNight ? 'night' : 'day'] || bgGradients.clear.day;

  const isLight = theme === 'light';
  const rootBg = isLight ? '#e8edf5' : grad;
  const textPrimary = isLight ? '#0f172a' : '#e2e8f0';
  const textMuted = isLight ? 'rgba(15,23,42,0.55)' : 'rgba(226,232,240,0.5)';
  const cardBg = isLight ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.05)';
  const cardBorder = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.10)';

  //const cssVars = { '--text': textPrimary, '--muted': textMuted, '--card': cardBg, '--border': cardBorder };

  return (
    <div style={{ ...styles.root, background: rootBg, color: textPrimary, transition: 'background 1s ease, color 0.3s' }}>
      {/* Animated background */}
      {!isLight && <WeatherBackground type={bgType} isNight={isNight} />}

      {/* Aurora blobs (dark mode only) */}
      {!isLight && (
        <>
          <div style={styles.aurora1} />
          <div style={styles.aurora2} />
        </>
      )}

      <div style={styles.wrapper}>
        {/* Top bar */}
        <div style={styles.topBar}>
          <div style={styles.appTitle}>Aether</div>
          <div style={styles.topActions}>
            {/* Unit toggle */}
            <button style={{ ...styles.toggleBtn, color: textPrimary, borderColor: cardBorder, background: cardBg }}
              onClick={() => setUnit(u => u === 'C' ? 'F' : 'C')}>
              °{unit === 'C' ? 'F' : 'C'}
            </button>
            {/* Theme toggle */}
            <button style={{ ...styles.toggleBtn, color: textPrimary, borderColor: cardBorder, background: cardBg }}
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>
              {isLight ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
        <div style={{ ...styles.appTagline, color: textMuted }}>Real-time weather intelligence</div>

        {/* Search */}
        <SearchBar onSearch={load} onGeolocate={handleGeolocate} loading={loading} geoLoading={geoLoading} />

        {/* States */}
        {!loading && !weather && !error && (
          <div style={styles.emptyWrap}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem', opacity: 0.4 }}>🌍</div>
            <div style={{ ...styles.emptyText, color: textMuted }}>
              Search a city or use<br />your current location
            </div>
          </div>
        )}

        {loading && (
          <div style={styles.emptyWrap}>
            <div style={styles.spinner} />
            <div style={{ ...styles.emptyText, color: textMuted }}>Fetching weather data...</div>
          </div>
        )}

        {error && (
          <div style={styles.emptyWrap}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⚠️</div>
            <div style={{ color: '#f87171', fontSize: '0.92rem' }}>{error}</div>
          </div>
        )}

        {/* Weather alerts */}
        {weather?.alerts?.length > 0 && (
          <div style={styles.alertBanner}>
            <span style={{ fontSize: '1.1rem' }}>🚨</span>
            <div>
              <div style={styles.alertTitle}>{weather.alerts[0].event}</div>
              <div style={styles.alertDesc}>{weather.alerts[0].description}</div>
            </div>
          </div>
        )}

        {weather && weather.sunrise &&(
          <>
            {/* ── Main hero card ── */}
            <div style={{ ...styles.heroCard, background: cardBg, border: `1px solid ${cardBorder}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ ...styles.cityName, color: textPrimary }}>{weather.city}</div>
                  <div style={{ ...styles.countryDate, color: textMuted }}>
                    {weather.country} · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </div>
                </div>
                <div style={{ fontSize: '4.5rem', lineHeight: 1, filter: 'drop-shadow(0 0 12px rgba(94,234,212,0.3))' }}>
                  {weather.emoji}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, margin: '0.5rem 0' }}>
                <span style={styles.tempBig}>{unit === 'C' ? weather.temp : Math.round(weather.temp * 9/5 + 32)}</span>
                <span style={{ ...styles.tempUnit, color: textMuted }}>°{unit}</span>
                <div style={{ marginLeft: 8, marginBottom: 12 }}>
                  <div style={{ fontSize: '0.8rem', color: textMuted }}>↑ {tempStr(weather.tempMax, unit)}</div>
                  <div style={{ fontSize: '0.8rem', color: textMuted }}>↓ {tempStr(weather.tempMin, unit)}</div>
                </div>
              </div>

              <div style={{ ...styles.conditionText, color: textMuted }}>
                {weather.condition} · Feels like {tempStr(weather.feelsLike, unit)}
              </div>

              {/* Quick stats */}
              <div style={styles.statsRow}>
                {[
                  { icon: '💧', label: 'Humidity', value: `${weather.humidity}%` },
                  { icon: '💨', label: 'Wind', value: speedStr(weather.windSpeed, unit) },
                  { icon: '👁️', label: 'Visibility', value: `${weather.visibility} km` },
                ].map(s => (
                  <div key={s.label} style={{ ...styles.statBox, background: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)', border: `1px solid ${cardBorder}` }}>
                    <div style={{ fontSize: '1.1rem', marginBottom: 3 }}>{s.icon}</div>
                    <div style={{ ...styles.statLabel, color: textMuted }}>{s.label}</div>
                    <div style={{ ...styles.statValue, color: textPrimary }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hourly */}
            <HourlyForecast hourly={weather.hourly} unit={unit} />

            {/* Daily */}
            <DailyForecast forecast={weather.forecast} unit={unit} />

            {/* Details + comfort bars */}
            <WeatherDetails w={weather} unit={unit} />
          </>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        input { color-scheme: dark; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 99px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes auroraMove1 { from { transform: translate(0,0) rotate(-5deg); } to { transform: translate(5%,8%) rotate(5deg); } }
        @keyframes auroraMove2 { from { transform: translate(0,0) rotate(3deg); } to { transform: translate(-4%,-6%) rotate(-3deg); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
  


const styles = {
  root: {
    minHeight: '100vh',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem 1rem 5rem',
    position: 'relative',
    overflowX: 'hidden',
  },
  aurora1: {
    position: 'fixed', top: '-40%', left: '-20%',
    width: '80%', height: '70%',
    background: 'radial-gradient(ellipse, rgba(94,234,212,0.15) 0%, transparent 70%)',
    pointerEvents: 'none',
    animation: 'auroraMove1 12s ease-in-out infinite alternate',
    zIndex: 0,
  },
  aurora2: {
    position: 'fixed', bottom: '-30%', right: '-10%',
    width: '70%', height: '60%',
    background: 'radial-gradient(ellipse, rgba(129,140,248,0.12) 0%, transparent 70%)',
    pointerEvents: 'none',
    animation: 'auroraMove2 15s ease-in-out infinite alternate',
    zIndex: 0,
  },
  wrapper: {
    position: 'relative', zIndex: 2,
    width: '100%', maxWidth: 580,
    display: 'flex', flexDirection: 'column', gap: '1.25rem',
  },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  appTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em',
    background: 'linear-gradient(135deg, #5eead4, #818cf8)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
  },
  topActions: { display: 'flex', gap: 8 },
  toggleBtn: {
    border: '1px solid',
    borderRadius: 10,
    padding: '6px 12px',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.88rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
  appTagline: {
    fontSize: '0.82rem', letterSpacing: '0.05em',
    textTransform: 'uppercase', marginTop: '-0.5rem',
  },
  heroCard: {
    borderRadius: 20, padding: '1.5rem',
    backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
    animation: 'fadeUp 0.45s ease forwards',
  },
  cityName: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.15rem',
  },
  countryDate: { fontSize: '0.82rem', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '0.75rem' },
  tempBig: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '5rem', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em',
    background: 'linear-gradient(135deg, #fff 0%, #5eead4 100%)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
  },
  tempUnit: { fontSize: '2rem', fontWeight: 400, marginBottom: '0.8rem' },
  conditionText: { fontSize: '1rem', fontWeight: 300, marginBottom: '1.2rem' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 },
  statBox: { borderRadius: 12, padding: '0.75rem', textAlign: 'center' },
  statLabel: { fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 },
  statValue: { fontSize: '0.95rem', fontWeight: 600 },
  alertBanner: {
    background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.35)',
    borderRadius: 14, padding: '1rem 1.2rem',
    display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
  },
  alertTitle: { fontSize: '0.88rem', fontWeight: 700, color: '#f87171', marginBottom: 4 },
  alertDesc: { fontSize: '0.78rem', color: 'rgba(248,113,113,0.8)', lineHeight: 1.5 },
  emptyWrap: { textAlign: 'center', padding: '4rem 1rem' },
  emptyText: { fontSize: '0.9rem', lineHeight: 1.7 },
  spinner: {
    width: 40, height: 40,
    border: '3px solid rgba(94,234,212,0.15)',
    borderTopColor: '#5eead4',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    margin: '0 auto 1rem',
  },
};
