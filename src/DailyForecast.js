import { tempStr, uvInfo } from './utils/utils';

export default function DailyForecast({ forecast, unit }) {
  return (
    <div style={styles.card}>
      <div style={styles.sectionTitle}>5-Day Forecast</div>
      <div style={styles.list}>
        {forecast.map((f, i) => {
          const uv = uvInfo(f.uvi);
          return (
            <div key={i} style={{ ...styles.row, borderBottom: i < forecast.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
              {/* Day + emoji */}
              <div style={styles.left}>
                <span style={{ fontSize: '1.3rem', marginRight: 10 }}>{f.emoji}</span>
                <div>
                  <div style={styles.dayName}>{i === 0 ? 'Today' : f.day}</div>
                  <div style={styles.dayCondition}>{f.condition}</div>
                </div>
              </div>

              {/* Rain + UV */}
              <div style={styles.mid}>
                {f.pop > 0 && (
                  <span style={styles.popBadge}>💧 {f.pop}%</span>
                )}
                <span style={{ ...styles.uvBadge, background: uv.color + '22', color: uv.color }}>
                  UV {f.uvi}
                </span>
              </div>

              {/* Temps */}
              <div style={styles.right}>
                <span style={styles.hi}>{tempStr(f.high, unit)}</span>
                <span style={styles.lo}>{tempStr(f.low, unit)}</span>
              </div>
            </div>
          );
        })}
      </div>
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
  list: { display: 'flex', flexDirection: 'column' },
  row: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 0',
    gap: 8,
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  dayName: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#e2e8f0',
  },
  dayCondition: {
    fontSize: '0.72rem',
    color: 'rgba(226,232,240,0.45)',
    marginTop: 1,
  },
  mid: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 3,
    marginRight: 12,
  },
  popBadge: {
    fontSize: '0.68rem',
    color: '#60a5fa',
    background: 'rgba(96,165,250,0.12)',
    borderRadius: 99,
    padding: '2px 7px',
  },
  uvBadge: {
    fontSize: '0.68rem',
    borderRadius: 99,
    padding: '2px 7px',
    fontWeight: 600,
  },
  right: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 2,
    flexShrink: 0,
  },
  hi: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#e2e8f0',
  },
  lo: {
    fontSize: '0.78rem',
    color: 'rgba(226,232,240,0.45)',
  },
};
