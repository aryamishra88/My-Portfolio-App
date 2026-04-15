import { useState, useEffect } from 'react';

export default function CounterPage() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [auto, setAuto] = useState(false);
  const [history, setHistory] = useState([]);

  const [max, setMax] = useState(0);
  const [min, setMin] = useState(0);

  // Auto mode
  useEffect(() => {
    if (!auto) return;
    const interval = setInterval(() => {
      updateCount(count + step, 'AUTO +');
    }, 800);
    return () => clearInterval(interval);
  }, [auto, count, step]);

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowUp') updateCount(count + step, '+');
      if (e.key === 'ArrowDown') updateCount(count - step, '-');
      if (e.key.toLowerCase() === 'r') reset();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [count, step]);

  const updateCount = (val, action) => {
    setCount(val);
    setHistory(h => [ `${action} → ${val}`, ...h.slice(0, 4) ]);
    setMax(m => Math.max(m, val));
    setMin(m => Math.min(m, val));
  };

  const reset = () => {
    setCount(0);
    setHistory([]);
    setMax(0);
    setMin(0);
  };

  return (
    <div style={styles.root}>

      {/* Background */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      <div style={styles.wrapper}>

        {/* Title */}
        <div style={styles.title}>🔢 Counter Studio</div>
        <div style={styles.subtitle}>Advanced interactive counter</div>

        {/* Main Card */}
        <div style={styles.card}>

          {/* Counter */}
          <div style={styles.counter}>{count}</div>

          {/* Buttons */}
          <div style={styles.row}>
            <button style={styles.btn} onClick={() => updateCount(count - step, '-')}>−</button>
            <button style={styles.btn} onClick={reset}>Reset</button>
            <button style={styles.btn} onClick={() => updateCount(count + step, '+')}>+</button>
          </div>

          {/* Step Control */}
          <div style={styles.section}>
            Step:
            <input
              type="number"
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
              style={styles.input}
            />
          </div>

          {/* Auto Mode */}
          <div style={styles.section}>
            <button
              style={{
                ...styles.toggle,
                background: auto ? '#22c55e' : 'rgba(255,255,255,0.08)'
              }}
              onClick={() => setAuto(!auto)}
            >
              {auto ? 'Auto ON ⚡' : 'Auto OFF'}
            </button>
          </div>

          {/* Stats */}
          <div style={styles.stats}>
            <div>Max: {max}</div>
            <div>Min: {min}</div>
          </div>

          {/* History */}
          <div style={styles.history}>
            {history.map((h, i) => (
              <div key={i} style={styles.historyItem}>{h}</div>
            ))}
          </div>

        </div>

      </div>

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

    </div>
  );
}

const styles = {
  root: {
    minHeight: '100vh',
    width: '100%',
    background: '#080c1a',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'DM Sans', sans-serif",
    color: '#e2e8f0',
    position: 'relative',
    overflow: 'hidden',
  },

  bg1: {
    position: 'absolute',
    width: 500,
    height: 500,
    background: 'radial-gradient(circle, rgba(94,234,212,0.15), transparent)',
    top: '-150px',
    left: '-150px',
    filter: 'blur(100px)',
  },

  bg2: {
    position: 'absolute',
    width: 500,
    height: 500,
    background: 'radial-gradient(circle, rgba(129,140,248,0.15), transparent)',
    bottom: '-150px',
    right: '-150px',
    filter: 'blur(100px)',
  },

  wrapper: {
    zIndex: 2,
    width: '100%',
    maxWidth: 420,
    padding: '1rem',
    textAlign: 'center',
  },

  title: {
    fontSize: '2.2rem',
    fontWeight: 800,
    background: 'linear-gradient(135deg,#5eead4,#818cf8,#f472b6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '0.4rem',
  },

  subtitle: {
    fontSize: '0.8rem',
    color: 'rgba(226,232,240,0.5)',
    marginBottom: '1.5rem',
  },

  card: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: '2rem',
    backdropFilter: 'blur(14px)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },

  counter: {
    fontSize: '4rem',
    fontWeight: 800,
    background: 'linear-gradient(135deg,#fff,#5eead4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  row: {
    display: 'flex',
    gap: 10,
  },

  btn: {
    flex: 1,
    padding: '0.7rem',
    borderRadius: 12,
    border: 'none',
    background: 'linear-gradient(135deg,#5eead4,#818cf8)',
    fontWeight: 700,
    cursor: 'pointer',
  },

  input: {
    marginLeft: 10,
    width: 60,
    padding: '0.3rem',
    borderRadius: 8,
    border: 'none',
    textAlign: 'center',
  },

  section: {
    fontSize: '0.8rem',
    color: 'rgba(226,232,240,0.6)',
  },

  toggle: {
    padding: '0.5rem 1rem',
    borderRadius: 10,
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
  },

  stats: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    opacity: 0.7,
  },

  history: {
    marginTop: '0.5rem',
  },

  historyItem: {
    fontSize: '0.75rem',
    opacity: 0.6,
  },
};