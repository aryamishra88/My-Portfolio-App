import { useState, useRef, useEffect } from 'react';

export default function SearchBar({ onSearch, onGeolocate, loading, geoLoading }) {
  const [city, setCity] = useState('');
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('weatherHistory') || '[]'); } catch { return []; }
  });
  const [showHistory, setShowHistory] = useState(false);
  const inputRef = useRef(null);
  const dropRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setShowHistory(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const submit = (val) => {
    const q = (val || city).trim();
    if (!q) return;
    setShowHistory(false);
    setCity(q);
    // Save to history
    const updated = [q, ...history.filter(h => h.toLowerCase() !== q.toLowerCase())].slice(0, 6);
    setHistory(updated);
    localStorage.setItem('weatherHistory', JSON.stringify(updated));
    onSearch(q);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('weatherHistory');
  };

  return (
    <div style={{ position: 'relative', marginBottom: '1.5rem' }} ref={dropRef}>
      <div style={styles.searchRow}>
        {/* Input */}
        <div style={{ position: 'relative', flex: 1 }}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            ref={inputRef}
            style={styles.input}
            placeholder="Search city..."
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            onFocus={() => history.length > 0 && setShowHistory(true)}
          />
        </div>

        {/* Geo button */}
        <button
          style={{ ...styles.iconBtn, opacity: geoLoading ? 0.5 : 1 }}
          onClick={onGeolocate}
          disabled={geoLoading}
          title="Use my location"
        >
          {geoLoading ? '⏳' : '📍'}
        </button>

        {/* Search button */}
        <button
          style={{ ...styles.searchBtn, opacity: loading ? 0.6 : 1 }}
          onClick={() => submit()}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Search'}
        </button>
      </div>

      {/* History dropdown */}
      {showHistory && history.length > 0 && (
        <div style={styles.dropdown}>
          <div style={styles.dropHeader}>
            <span style={styles.dropLabel}>Recent searches</span>
            <button style={styles.clearBtn} onClick={clearHistory}>Clear</button>
          </div>
          {history.map(h => (
            <div
              key={h}
              style={styles.dropItem}
              onClick={() => { setCity(h); submit(h); }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ opacity: 0.5, marginRight: 8, fontSize: '0.85rem' }}>🕐</span>
              {h}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  searchRow: {
    display: 'flex',
    gap: 8,
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 14,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '1rem',
    pointerEvents: 'none',
    opacity: 0.5,
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 14,
    padding: '0.85rem 1rem 0.85rem 2.6rem',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '1rem',
    color: '#e2e8f0',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  iconBtn: {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 12,
    width: 46,
    height: 46,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '1.1rem',
    flexShrink: 0,
    transition: 'background 0.2s',
  },
  searchBtn: {
    background: 'linear-gradient(135deg, #5eead4, #818cf8)',
    border: 'none',
    borderRadius: 14,
    padding: '0.85rem 1.3rem',
    fontFamily: "'Syne', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#080c1a',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'opacity 0.2s, transform 0.15s',
    flexShrink: 0,
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 6px)',
    left: 0,
    right: 0,
    background: '#12192e',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 14,
    overflow: 'hidden',
    zIndex: 100,
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
  },
  dropHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 14px 6px',
  },
  dropLabel: {
    fontSize: '0.72rem',
    color: 'rgba(226,232,240,0.4)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: '#5eead4',
    fontSize: '0.78rem',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
  },
  dropItem: {
    padding: '10px 14px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    color: '#e2e8f0',
    display: 'flex',
    alignItems: 'center',
    transition: 'background 0.15s',
  },
};
