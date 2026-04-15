
import { useState, useEffect } from 'react';

export default function ThemePage() {

  const [mode, setMode] = useState('dark');
  const [accent, setAccent] = useState('#5eead4');
  const [bgType, setBgType] = useState('aether');

  const isLight = mode === 'light';

  const backgrounds = {
    aether: '#080c1a',
    sunset: 'linear-gradient(160deg,#1e293b,#7c3aed,#ec4899)',
    ocean: 'linear-gradient(160deg,#0f172a,#0369a1,#22d3ee)',
  };

  // ✅ LOAD THEME (SAFE)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('theme'));
      if (saved && typeof saved === 'object') {
        setMode(saved.mode || 'dark');
        setAccent(saved.accent || '#5eead4');
        setBgType(saved.bgType || 'aether');
      }
    } catch {
      localStorage.removeItem('theme');
    }
  }, []);

  // ✅ SAVE THEME
  useEffect(() => {
    localStorage.setItem(
      'theme',
      JSON.stringify({ mode, accent, bgType })
    );
  }, [mode, accent, bgType]);

  return (
    <div style={{
      ...styles.root,
      background: isLight ? '#e8edf5' : backgrounds[bgType],
      color: isLight ? '#0f172a' : '#e2e8f0'
    }}>

      {/* Glow */}
      {!isLight && (
        <>
          <div style={styles.bg1}></div>
          <div style={styles.bg2}></div>
        </>
      )}

      <div style={styles.wrapper}>

        {/* Title */}
        <h1 style={{ ...styles.title, color: accent }}>
          🎨 Theme Studio
        </h1>

        {/* Mode Toggle */}
        <div style={styles.section}>
          <span>Mode</span>
          <button
            style={{ ...styles.btn, background: accent }}
            onClick={() => setMode(m => m === 'dark' ? 'light' : 'dark')}
          >
            {isLight ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>

        {/* Accent */}
        <div style={styles.section}>
          <span>Accent</span>
          <input
            type="color"
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
            style={styles.color}
          />
        </div>

        {/* Background */}
        <div style={styles.section}>
          <span>Background</span>
          <div style={styles.bgRow}>
            {Object.keys(backgrounds).map(bg => (
              <button
                key={bg}
                onClick={() => setBgType(bg)}
                style={{
                  ...styles.bgBtn,
                  border: bgType === bg
                    ? `2px solid ${accent}`
                    : '1px solid rgba(255,255,255,0.2)'
                }}
              >
                {bg}
              </button>
            ))}
          </div>
        </div>

        {/* Reset */}
        <button
          style={styles.reset}
          onClick={() => {
            setMode('dark');
            setAccent('#5eead4');
            setBgType('aether');
          }}
        >
          Reset Theme
        </button>

      </div>

      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        body { margin:0; }
      `}</style>

    </div>
  );
}

const styles = {
  root: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'DM Sans', sans-serif",
    position: 'relative',
    overflow: 'hidden',
  },

  bg1: {
    position: 'absolute',
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(94,234,212,0.15), transparent)',
    top: '-100px',
    left: '-100px',
    filter: 'blur(80px)',
  },

  bg2: {
    position: 'absolute',
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(129,140,248,0.15), transparent)',
    bottom: '-100px',
    right: '-100px',
    filter: 'blur(80px)',
  },

  wrapper: {
    zIndex: 2,
    background: 'rgba(255,255,255,0.05)',
    padding: '2rem',
    borderRadius: 20,
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.1)',
    width: 320,
  },

  title: {
    textAlign: 'center',
    fontSize: '1.8rem',
    fontWeight: 800,
    marginBottom: '1.5rem',
  },

  section: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },

  btn: {
    padding: '0.4rem 0.8rem',
    borderRadius: 10,
    border: 'none',
    color: '#000',
    fontWeight: 600,
    cursor: 'pointer',
  },

  color: {
    border: 'none',
    width: 40,
    height: 30,
    cursor: 'pointer',
  },

  bgRow: {
    display: 'flex',
    gap: 6,
  },

  bgBtn: {
    padding: '4px 8px',
    borderRadius: 8,
    background: 'transparent',
    color: 'inherit',
    cursor: 'pointer',
    fontSize: '0.7rem',
  },

  reset: {
    marginTop: '1rem',
    width: '100%',
    padding: '0.6rem',
    borderRadius: 10,
    border: 'none',
    background: 'linear-gradient(135deg,#f97316,#ef4444)',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
  },
};