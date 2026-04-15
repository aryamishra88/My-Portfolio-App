import { useState } from 'react';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const validate = () => {
    if (!form.name || !form.email || !form.password || !form.confirm) {
      return 'All fields are required';
    }

    if (!form.email.includes('@')) {
      return 'Invalid email';
    }

    if (form.password.length < 6) {
      return 'Password must be at least 6 characters';
    }

    if (form.password !== form.confirm) {
      return 'Passwords do not match';
    }

    return null;
  };

  const handleSubmit = () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setSuccess('Registration Successful 🎉');
    setForm({ name: '', email: '', password: '', confirm: '' });
  };

  return (
    <div style={styles.root}>

      {/* Background */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      <div style={styles.container}>

        {/* TITLE */}
        <h1 style={styles.title}>📝 Create Account</h1>

        {/* FORM CARD */}
        <div style={styles.card}>

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="confirm"
            placeholder="Confirm Password"
            value={form.confirm}
            onChange={handleChange}
            style={styles.input}
          />

          <button style={styles.button} onClick={handleSubmit}>
            Register
          </button>

          {/* ERROR */}
          {error && <div style={styles.error}>{error}</div>}

          {/* SUCCESS */}
          {success && <div style={styles.success}>{success}</div>}

        </div>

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

  card: {
    width: '100%',
    maxWidth: 400,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: '2rem',
    backdropFilter: 'blur(12px)',
  },

  input: {
    width: '100%',
    padding: '0.9rem',
    borderRadius: 12,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.07)',
    color: '#fff',
    marginBottom: '1rem',
    outline: 'none',
  },

  button: {
    width: '100%',
    padding: '1rem',
    borderRadius: 12,
    border: 'none',
    background: 'linear-gradient(135deg,#5eead4,#818cf8)',
    fontWeight: 700,
    cursor: 'pointer',
  },

  error: {
    marginTop: '1rem',
    color: '#ef4444',
    fontWeight: 600,
  },

  success: {
    marginTop: '1rem',
    color: '#34d399',
    fontWeight: 600,
  },
};