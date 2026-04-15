import { useState, useEffect } from 'react';
import { tempStr, speedStr } from '../utils/utils';

function ComfortBar({ label, value, gradient }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 400);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div style={styles.barRow}>
      <div style={styles.barLabel}>{label}</div>
      <div style={styles.barTrack}>
        <div style={{ ...styles.barFill, width: `${width}%`, background: gradient, transition: 'width 1s cubic-bezier(.34,1.56,.64,1)' }} />
      </div>
      <div style={styles.barVal}>{value}%</div>
    </div>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div style={styles.detailItem}>
      <div style={{ fontSize: '1.3rem', flexShrink: 0 }}>{icon}</div>
      <div>
        <div style={styles.detailLabel}>{label}</div>
        <div style={styles.detailVal}>{value}</div>
      </div>
    </div>
  );
}

export default function WeatherDetails({ w, unit }) {
    if (!w) return null;
  return (
    <>
      {/* Detail grid */}
      <div style={styles.grid}>
        <DetailItem icon="🌅" label="Sunrise" value={w.sunrise} />
        <DetailItem icon="🌇" label="Sunset" value={w.sunset} />
        <DetailItem icon="🌡️" label="Pressure" value={`${w.pressure} hPa`} />
        <DetailItem icon="💦" label="Dew Point" value={tempStr(w.dewPoint, unit)} />
        <DetailItem
          icon="☀️" label="UV Index"
          value={
            <span>
              {w.uvIndex}{' '}
              <span style={{ ...styles.uvBadge, background: w.uvColor + '22', color: w.uvColor }}>{w.uvLabel}</span>
            </span>
          }
        />
        <DetailItem
          icon="🌬️" label="Air Quality"
          value={
            <span>
              <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: w.aqiColor, marginRight: 6 }} />
              {w.airQuality}
            </span>
          }
        />
        <DetailItem icon="☁️" label="Cloud Cover" value={`${w.cloudiness}%`} />
        <DetailItem icon="🧭" label="Wind Dir." value={w.windDirection} />
        {w.windGust && <DetailItem icon="💨" label="Wind Gust" value={speedStr(w.windGust, unit)} />}
        <DetailItem icon="🌙" label="Moon Phase" value={w.moonPhase} />
      </div>

      {/* Comfort bars */}
      <div style={styles.card}>
        <div style={styles.sectionTitle}>Comfort Index</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <ComfortBar label="Humidity" value={w.humidityPct} gradient="linear-gradient(90deg,#5eead4,#818cf8)" />
          <ComfortBar label="Wind" value={w.windPct} gradient="linear-gradient(90deg,#818cf8,#f472b6)" />
          <ComfortBar label="UV" value={w.uvPct} gradient="linear-gradient(90deg,#fbbf24,#f97316)" />
          <ComfortBar label="Visibility" value={w.visPct} gradient="linear-gradient(90deg,#5eead4,#22c55e)" />
        </div>
      </div>
    </>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 10,
  },
  detailItem: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: 14,
    padding: '1rem 1.1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    backdropFilter: 'blur(12px)',
  },
  detailLabel: {
    fontSize: '0.7rem',
    color: 'rgba(226,232,240,0.5)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  detailVal: {
    fontSize: '0.95rem',
    fontWeight: 600,
    marginTop: 2,
    color: '#e2e8f0',
  },
  uvBadge: {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: 99,
    fontSize: '0.72rem',
    fontWeight: 600,
  },
  card: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: 20,
    padding: '1.5rem',
    backdropFilter: 'blur(12px)',
  },
  sectionTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'rgba(226,232,240,0.5)',
    marginBottom: '1rem',
  },
  barRow: { display: 'flex', alignItems: 'center', gap: 10 },
  barLabel: { fontSize: '0.78rem', color: 'rgba(226,232,240,0.5)', width: 78, flexShrink: 0 },
  barTrack: { flex: 1, height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 99, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 99 },
  barVal: { fontSize: '0.78rem', fontWeight: 600, width: 40, textAlign: 'right', flexShrink: 0, color: '#e2e8f0' },
};
