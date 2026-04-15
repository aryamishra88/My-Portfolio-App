// import { useState } from 'react';

// export default function PrimePage() {
//   const [num, setNum] = useState('');
//   const [result, setResult] = useState(null);
//   const [factors, setFactors] = useState([]);
//   const [details, setDetails] = useState('');

//   const analyze = (value) => {
//     const n = Number(value);

//     if (!value || isNaN(n)) {
//       setResult(null);
//       setFactors([]);
//       setDetails('');
//       return;
//     }

//     if (n <= 1) {
//       setResult('Not Prime ❌');
//       setDetails('Numbers ≤ 1 are not prime');
//       setFactors([1]);
//       return;
//     }

//     let isPrime = true;
//     let f = [];

//     for (let i = 2; i <= Math.sqrt(n); i++) {
//       if (n % i === 0) {
//         isPrime = false;
//         f.push(i, n / i);
//       }
//     }

//     if (isPrime) {
//       setResult('Prime Number ✅');
//       setFactors([]);
//       setDetails(`No divisors between 2 and √${n}`);
//     } else {
//       const unique = [...new Set(f.sort((a, b) => a - b))];
//       setResult('Not Prime ❌');
//       setFactors(unique);
//       setDetails(`Divisible by ${unique.join(', ')}`);
//     }
//   };

//   const numberType = (n) => {
//     if (!n) return '';
//     return n % 2 === 0 ? 'Even' : 'Odd';
//   };

//   return (
//     <div style={styles.root}>

//       {/* Aurora */}
//       <div style={styles.bg1}></div>
//       <div style={styles.bg2}></div>

//       <div style={styles.container}>

//         {/* TITLE */}
//         <h1 style={styles.title}>🔍 Prime Analyzer</h1>

//         {/* INPUT CARD */}
//         <div style={styles.card}>

//           <input
//             type="number"
//             placeholder="Enter a number..."
//             value={num}
//             onChange={(e) => {
//               setNum(e.target.value);
//               analyze(e.target.value);
//             }}
//             style={styles.input}
//           />

//           <button style={styles.button} onClick={() => analyze(num)}>
//             Analyze
//           </button>

//         </div>

//         {/* RESULT */}
//         {result && (
//           <div style={{
//             ...styles.resultCard,
//             borderColor: result.includes('Prime') ? '#34d399' : '#ef4444'
//           }}>

//             <h2 style={styles.result}>{result}</h2>

//             <p style={styles.meta}>
//               Type: {numberType(Number(num))}
//             </p>

//             <p style={styles.meta}>{details}</p>

//             {factors.length > 0 && (
//               <div style={styles.factorBox}>
//                 Factors: {factors.join(', ')}
//               </div>
//             )}

//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// const styles = {
//  root: {
//   position: 'fixed',   // 🔥 KEY FIX
//   top: 0,
//   left: 0,
//   width: '100%',
//   height: '100%',
//   background: '#080c1a',
//   color: '#e2e8f0',
//   fontFamily: "'DM Sans', sans-serif",
//   overflow: 'hidden',   // allow scroll inside
// },
//   bg1: {
//   position: 'absolute',
//   width: 300,
//   height: 300,
//   background: 'radial-gradient(circle, rgba(94,234,212,0.15), transparent)',
//   top: '-50px',
//   left: '-50px',
//   filter: 'blur(60px)',
// },

// bg2: {
//   position: 'absolute',
//   width: 300,
//   height: 300,
//   background: 'radial-gradient(circle, rgba(129,140,248,0.15), transparent)',
//   bottom: '-50px',
//   right: '-50px',
//   filter: 'blur(60px)',
// },

//   container: {
//     maxWidth: 1000,
//     margin: '0 auto',
//     width: '100%',
//     padding: '80px 20px 40px', // controlled spacing (navbar safe)
//   },

//   title: {
//     textAlign: 'center',
//     fontSize: '2.5rem',
//     fontWeight: 800,
//     marginBottom: '2rem',
//     background: 'linear-gradient(135deg,#5eead4,#818cf8)',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//   },

//   card: {
//     background: 'rgba(255,255,255,0.04)',
//     border: '1px solid rgba(255,255,255,0.08)',
//     borderRadius: 20,
//     padding: '2rem',
//     backdropFilter: 'blur(12px)',
//     marginBottom: '2rem',
//   },

//   input: {
//     width: '100%',
//     padding: '1rem',
//     borderRadius: 12,
//     border: '1px solid rgba(255,255,255,0.1)',
//     background: 'rgba(255,255,255,0.07)',
//     color: '#fff',
//     marginBottom: '1rem',
//     outline: 'none',
//   },

//   button: {
//     width: '100%',
//     padding: '1rem',
//     borderRadius: 12,
//     border: 'none',
//     background: 'linear-gradient(135deg,#5eead4,#818cf8)',
//     fontWeight: 700,
//     cursor: 'pointer',
//   },

//   resultCard: {
//     border: '2px solid',
//     padding: '2rem',
//     borderRadius: 20,
//     background: 'rgba(255,255,255,0.04)',
//   },

//   result: {
//     fontSize: '1.8rem',
//     fontWeight: 800,
//     marginBottom: '0.5rem',
//   },

//   meta: {
//     opacity: 0.7,
//     marginBottom: '0.5rem',
//   },

//   factorBox: {
//     marginTop: '1rem',
//     padding: '1rem',
//     borderRadius: 10,
//     background: 'rgba(255,255,255,0.05)',
//   },
// };


// src/pages/PrimePage.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PrimePage() {
  const [num, setNum] = useState('');
  const [result, setResult] = useState(null);
  const [factors, setFactors] = useState([]);
  const [details, setDetails] = useState('');
  const navigate = useNavigate();

  const analyze = (value) => {
    const n = Number(value);

    if (!value || isNaN(n)) {
      setResult(null);
      setFactors([]);
      setDetails('');
      return;
    }

    if (n <= 1) {
      setResult('Not Prime ❌');
      setDetails('Numbers ≤ 1 are not prime');
      setFactors([1]);
      return;
    }

    let isPrime = true;
    let f = [];

    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        isPrime = false;
        f.push(i, n / i);
      }
    }

    if (isPrime) {
      setResult('Prime Number ✅');
      setFactors([]);
      setDetails(`No divisors between 2 and √${n}`);
    } else {
      const unique = [...new Set(f.sort((a, b) => a - b))];
      setResult('Not Prime ❌');
      setFactors(unique);
      setDetails(`Divisible by ${unique.join(', ')}`);
    }
  };

  const numberType = (n) => {
    if (!n) return '';
    return n % 2 === 0 ? 'Even' : 'Odd';
  };

  return (
    <div style={styles.root}>
      {/* Aurora Background */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      {/* Floating Back Button */}
      <button style={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* Main container */}
      <div style={styles.container} className="scroll-hide">
        <h1 style={styles.title}>🔍 Prime Analyzer</h1>

        {/* Input Card */}
        <div style={styles.card}>
          <input
            type="number"
            placeholder="Enter a number..."
            value={num}
            onChange={(e) => {
              setNum(e.target.value);
              analyze(e.target.value);
            }}
            style={styles.input}
          />
          <button style={styles.button} onClick={() => analyze(num)}>
            Analyze
          </button>
        </div>

        {/* Result */}
        {result && (
          <div
            style={{
              ...styles.resultCard,
              borderColor: result.includes('Prime') ? '#34d399' : '#ef4444',
            }}
          >
            <h2 style={styles.result}>{result}</h2>
            <p style={styles.meta}>Type: {numberType(Number(num))}</p>
            <p style={styles.meta}>{details}</p>
            {factors.length > 0 && (
              <div style={styles.factorBox}>Factors: {factors.join(', ')}</div>
            )}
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
    width: '100%',   // prevents side scrollbar
    height: '100vh',
    background: '#080c1a',
    color: '#e2e8f0',
    fontFamily: "'DM Sans', sans-serif",
    overflow: 'hidden', // hides outer scrollbars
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
    maxWidth: 1000,
    margin: '0 auto',
    width: '100%',
    height: '100%',
    padding: '80px 20px 40px',
    overflowY: 'auto', // inner scroll only if needed
    boxSizing: 'border-box',
  },
  backButton: {
    position: 'fixed',
    top: 20,
    left: 20,
    padding: '0.5rem 1rem',
    borderRadius: 12,
    border: 'none',
    background: 'rgba(255,255,255,0.08)',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
    backdropFilter: 'blur(10px)',
    zIndex: 10,
  },
  title: {
    textAlign: 'center',
    fontSize: '2.5rem',
    fontWeight: 800,
    marginBottom: '2rem',
    background: 'linear-gradient(135deg,#5eead4,#818cf8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  card: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 20,
    padding: '2rem',
    backdropFilter: 'blur(12px)',
    marginBottom: '2rem',
  },
  input: {
    width: '100%',
    padding: '1rem',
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
  resultCard: {
    border: '2px solid',
    padding: '2rem',
    borderRadius: 20,
    background: 'rgba(255,255,255,0.04)',
  },
  result: {
    fontSize: '1.8rem',
    fontWeight: 800,
    marginBottom: '0.5rem',
  },
  meta: {
    opacity: 0.7,
    marginBottom: '0.5rem',
  },
  factorBox: {
    marginTop: '1rem',
    padding: '1rem',
    borderRadius: 10,
    background: 'rgba(255,255,255,0.05)',
  },
};