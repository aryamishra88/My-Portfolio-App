import { useState, useEffect } from 'react';

export default function PalindromePage() {
  const [text, setText] = useState('');
  const [clean, setClean] = useState('');
  const [isPalindrome, setIsPalindrome] = useState(null);

  useEffect(() => {
    const filtered = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    setClean(filtered);

    if (!filtered) {
      setIsPalindrome(null);
      return;
    }

    const reversed = filtered.split('').reverse().join('');
    setIsPalindrome(filtered === reversed);
  }, [text]);

  return (
    <div style={styles.root}>

      {/* Background glow */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      <div style={styles.wrapper}>

        {/* Title */}
        <div style={styles.title}>
          🔤 Palindrome Studio
        </div>

        <div style={styles.subtitle}>
          Type anything and check instantly ✨
        </div>

        {/* Card */}
        <div style={styles.card}>

          {/* Input */}
          <input
            type="text"
            placeholder="Try 'madam' or 'racecar'..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={styles.input}
          />

          {/* Cleaned Text */}
          {clean && (
            <div style={styles.info}>
              Cleaned: <span style={styles.highlight}>{clean}</span>
            </div>
          )}

          {/* Length */}
          {clean && (
            <div style={styles.info}>
              Length: {clean.length}
            </div>
          )}

          {/* Result */}
          {isPalindrome !== null && (
            <div style={{
              ...styles.result,
              background: isPalindrome
                ? 'rgba(34,197,94,0.1)'
                : 'rgba(239,68,68,0.1)',
              border: isPalindrome
                ? '1px solid rgba(34,197,94,0.3)'
                : '1px solid rgba(239,68,68,0.3)',
              color: isPalindrome ? '#22c55e' : '#ef4444'
            }}>
              {isPalindrome ? 'Palindrome ✅' : 'Not a Palindrome ❌'}
            </div>
          )}

        </div>

      </div>

      {/* Global styles */}
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }

        input::placeholder {
          color: rgba(226,232,240,0.4);
        }

        input:focus {
          border-color: #5eead4;
          box-shadow: 0 0 0 2px rgba(94,234,212,0.2);
        }
      `}</style>

    </div>
  );
}

const styles = {
  root: {
    minHeight: '100vh',
    width: '100%',
    margin: 0,
    padding: 0,
    background: '#080c1a',
    fontFamily: "'DM Sans', sans-serif",
    color: '#e2e8f0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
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
    fontSize: '2.3rem',
    fontWeight: 800,
    marginBottom: '0.5rem',
    background: 'linear-gradient(135deg,#5eead4,#818cf8,#f472b6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  subtitle: {
    fontSize: '0.85rem',
    color: 'rgba(226,232,240,0.5)',
    marginBottom: '1.8rem',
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

  input: {
    width: '100%',
    padding: '0.9rem',
    borderRadius: 12,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.07)',
    color: '#e2e8f0',
    outline: 'none',
    fontSize: '0.95rem',
  },

  info: {
    fontSize: '0.8rem',
    color: 'rgba(226,232,240,0.6)',
  },

  highlight: {
    color: '#5eead4',
    fontWeight: 600,
  },

  result: {
    marginTop: '0.8rem',
    padding: '0.8rem',
    borderRadius: 12,
    fontWeight: 700,
    fontSize: '1rem',
    letterSpacing: '0.03em',
  },
};