import { useState, useRef } from 'react';

export default function StopwatchPage() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const intervalRef = useRef(null);

  const start = () => {
    if (running) return;
    setRunning(true);

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 10);
    }, 10);
  };

  const pause = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
    setLaps([]);
  };

  const addLap = () => {
    if (time === 0) return;
    setLaps([formatTime(time), ...laps]);
  };

  const formatTime = (t) => {
    const min = Math.floor(t / 60000);
    const sec = Math.floor((t % 60000) / 1000);
    const ms = Math.floor((t % 1000) / 10);

    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(ms).padStart(2, '0')}`;
  };

  return (
    <div style={styles.root}>

      {/* Background */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      <div style={styles.container}>

        {/* TITLE */}
        <h1 style={styles.title}>⏱️ Stopwatch</h1>

        {/* TIME DISPLAY */}
        <div style={styles.timeCard}>
          {formatTime(time)}
        </div>

        {/* BUTTONS */}
        <div style={styles.buttonRow}>
          {!running ? (
            <button style={styles.btn} onClick={start}>Start</button>
          ) : (
            <button style={styles.btn} onClick={pause}>Pause</button>
          )}

          <button style={styles.btnSecondary} onClick={reset}>Reset</button>
          <button style={styles.btnSecondary} onClick={addLap}>Lap</button>
        </div>

        {/* LAPS */}
        {laps.length > 0 && (
          <div style={styles.lapCard}>
            <h3 style={styles.lapTitle}>Laps</h3>
            <div style={styles.lapList}>
              {laps.map((lap, i) => (
                <div key={i} style={styles.lapItem}>
                  <span>#{laps.length - i}</span>
                  <span>{lap}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  root: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: '#080c1a',
    color: '#e2e8f0',
    fontFamily: "'DM Sans', sans-serif",
    overflow: 'hidden',
  },

  bg1: {
    position: 'absolute',
    width: 300,
    height: 300,
    background: 'radial-gradient(circle, rgba(94,234,212,0.15), transparent)',
    top: '-50px',
    left: '-50px',
    filter: 'blur(60px)',
  },

  bg2: {
    position: 'absolute',
    width: 300,
    height: 300,
    background: 'radial-gradient(circle, rgba(129,140,248,0.15), transparent)',
    bottom: '-50px',
    right: '-50px',
    filter: 'blur(60px)',
  },

  container: {
    height: '100%',
    width: '100%',
    maxWidth: 1000,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },

  title: {
    fontSize: '2.5rem',
    fontWeight: 800,
    marginBottom: '2rem',
    background: 'linear-gradient(135deg,#5eead4,#818cf8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  timeCard: {
    fontSize: '3rem',
    fontWeight: 800,
    marginBottom: '2rem',
    padding: '1.5rem 3rem',
    borderRadius: 20,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
  },

  buttonRow: {
    display: 'flex',
    gap: 12,
    marginBottom: '2rem',
  },

  btn: {
    padding: '0.8rem 1.6rem',
    borderRadius: 12,
    border: 'none',
    background: 'linear-gradient(135deg,#5eead4,#818cf8)',
    fontWeight: 700,
    cursor: 'pointer',
  },

  btnSecondary: {
    padding: '0.8rem 1.4rem',
    borderRadius: 12,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.05)',
    color: '#e2e8f0',
    cursor: 'pointer',
  },

  lapCard: {
    width: '100%',
    maxWidth: 400,
    background: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: '1rem',
    overflowY: 'auto',
    maxHeight: '200px',
  },

  lapTitle: {
    marginBottom: '0.5rem',
  },

  lapList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },

  lapItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    padding: '6px 10px',
    background: 'rgba(255,255,255,0.04)',
    borderRadius: 8,
  },
};