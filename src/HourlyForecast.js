import { useRef } from 'react';
import { tempStr, speedStr } from './utils/utils';

export default function HourlyForecast({ hourly, unit }) {
  const scrollRef = useRef(null);

  return (
    <div style={styles.card}>
      <div style={styles.sectionTitle}>24-Hour Forecast</div>

      {/* Scrollable row */}
      <div ref={scrollRef} style={styles.scrollRow}>
        {(hourly || []).map((h, i) => (
          <div key={i} style={styles.hourItem}>
            <div style={styles.hourTime}>{i === 0 ? 'Now' : h.time}</div>
            <div style={{ fontSize: '1.4rem', margin: '6px 0' }}>{h.emoji}</div>
            <div style={styles.hourTemp}>{tempStr(h.temp, unit)}</div>

            {/* Rain chance bar */}
            {h.pop > 0 && (
              <div style={styles.popWrap}>
                <div style={{ fontSize: '0.6rem', color: '#60a5fa', marginBottom: 2 }}>
                  💧 {h.pop}%
                </div>
                <div style={styles.popTrack}>
                  <div style={{ ...styles.popFill, height: `${h.pop}%` }} />
                </div>
              </div>
            )}

            <div style={styles.hourWind}>
              {speedStr(h.windSpeed, unit)}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint gradient */}
      <div style={styles.fadeRight} />
    </div>
  );
}

const styles = {
  card: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: 20,
    padding: '1.5rem',
    backdropFilter: 'blur(12px)',
    position: 'relative',
    overflow: 'hidden',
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
  scrollRow: {
    display: 'flex',
    gap: 8,
    overflowX: 'auto',
    paddingBottom: 8,
    scrollbarWidth: 'thin',
    scrollbarColor: 'rgba(255,255,255,0.1) transparent',
  },
  hourItem: {
    flex: '0 0 auto',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 12,
    padding: '10px 10px 8px',
    textAlign: 'center',
    minWidth: 66,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  hourTime: {
    fontSize: '0.68rem',
    color: 'rgba(226,232,240,0.5)',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  hourTemp: {
    fontSize: '0.88rem',
    fontWeight: 600,
    color: '#e2e8f0',
    marginBottom: 4,
  },
  popWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 4,
  },
  popTrack: {
    width: 4,
    height: 20,
    background: 'rgba(255,255,255,0.08)',
    borderRadius: 99,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'flex-end',
  },
  popFill: {
    width: '100%',
    background: 'linear-gradient(180deg,#60a5fa,#3b82f6)',
    borderRadius: 99,
    transition: 'height 0.8s ease',
  },
  hourWind: {
    fontSize: '0.62rem',
    color: 'rgba(226,232,240,0.4)',
    marginTop: 2,
  },
  fadeRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 40,
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(8,12,26,0.6))',
    pointerEvents: 'none',
  },
};
