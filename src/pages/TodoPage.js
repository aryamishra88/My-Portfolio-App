import { useState, useEffect } from 'react';

export default function TodoPage() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const [dueDate, setDueDate] = useState('');

  // Load
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('todos')) || [];
    setTasks(saved);
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      priority,
      dueDate,
    };

    setTasks([newTask, ...tasks]);
    setText('');
    setDueDate('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true;
  });

  return (
    <div style={styles.root}>

      {/* Glow Background */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      <div style={styles.wrapper}>

        <h1 style={styles.title}>✅ Todo Studio</h1>

        {/* INPUT CARD */}
        <div style={styles.card}>

          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a task..."
            style={styles.input}
          />

          <div style={styles.row}>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              style={styles.select}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={styles.date}
            />
          </div>

          <button style={styles.addBtn} onClick={addTask}>
            Add Task
          </button>
        </div>

        {/* FILTERS */}
        <div style={styles.filters}>
          {['All', 'Active', 'Completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                ...styles.filterBtn,
                background: filter === f ? '#5eead4' : 'transparent',
                color: filter === f ? '#000' : '#e2e8f0'
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* TASK LIST */}
        <div style={styles.taskList}>
          {filteredTasks.map(task => (
            <div
              key={task.id}
              style={{
                ...styles.taskCard,
                opacity: task.completed ? 0.6 : 1,
                textDecoration: task.completed ? 'line-through' : 'none'
              }}
            >

              <div>
                <div style={styles.taskText}>{task.text}</div>

                <div style={styles.meta}>
                  <span>{task.priority}</span>
                  {task.dueDate && <span>📅 {task.dueDate}</span>}
                </div>
              </div>

              <div style={styles.actions}>
                <button onClick={() => toggleTask(task.id)}>✔</button>
                <button onClick={() => deleteTask(task.id)}>✖</button>
              </div>

            </div>
          ))}
        </div>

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
    background: '#080c1a',
    color: '#e2e8f0',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },

  bg1: {
    position: 'absolute',
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(94,234,212,0.2), transparent)',
    top: '-100px',
    left: '-100px',
    filter: 'blur(80px)',
  },

  bg2: {
    position: 'absolute',
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(129,140,248,0.2), transparent)',
    bottom: '-100px',
    right: '-100px',
    filter: 'blur(80px)',
  },

  wrapper: {
    zIndex: 2,
    width: '100%',
    maxWidth: 500,
    padding: '1rem',
  },

  title: {
    textAlign: 'center',
    fontSize: '2rem',
    fontWeight: 800,
    background: 'linear-gradient(135deg,#5eead4,#818cf8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '1.5rem',
  },

  card: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: '1.5rem',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.1)',
    marginBottom: '1rem',
  },

  input: {
    width: '100%',
    padding: '0.7rem',
    borderRadius: 10,
    border: 'none',
    marginBottom: '0.7rem',
  },

  row: {
    display: 'flex',
    gap: 10,
    marginBottom: '0.7rem',
  },

  select: {
    flex: 1,
    padding: '0.5rem',
    borderRadius: 10,
  },

  date: {
    flex: 1,
    padding: '0.5rem',
    borderRadius: 10,
  },

  addBtn: {
    width: '100%',
    padding: '0.7rem',
    borderRadius: 10,
    border: 'none',
    background: 'linear-gradient(135deg,#5eead4,#818cf8)',
    fontWeight: 700,
    cursor: 'pointer',
  },

  filters: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
  },

  filterBtn: {
    padding: '0.4rem 0.8rem',
    borderRadius: 20,
    border: '1px solid rgba(255,255,255,0.2)',
    cursor: 'pointer',
  },

  taskList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },

  taskCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.8rem',
    borderRadius: 14,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: '0.3s',
  },

  taskText: {
    fontWeight: 600,
  },

  meta: {
    fontSize: '0.7rem',
    opacity: 0.6,
    display: 'flex',
    gap: 10,
  },

  actions: {
    display: 'flex',
    gap: 6,
  },
};