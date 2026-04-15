// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import WeatherApp from './pages/WeatherApp';
// import CounterPage from './pages/CounterPage';
// import ThemePage from './pages/ThemePage';
// import StopwatchPage from './pages/StopwatchPage';
// import PrimePage from './pages/PrimePage';
// import PalindromePage from './pages/PalindromePage';
// import RegisterPage from './pages/RegisterPage';
// import TodoPage from './pages/TodoPage';
// import MapPage from './pages/MapPage';


// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
        
//         <Route path="/" element={<Home />} />
//         <Route path="/weather" element={<WeatherApp />} />
//         <Route path="/counter" element={<CounterPage />} />
//         <Route path="/theme" element={<ThemePage />} />
//         <Route path="/stopwatch" element={<StopwatchPage />} />
//         <Route path="/prime" element={<PrimePage />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/todo" element={<TodoPage />} />
//         <Route path="/map" element={<MapPage />} />
//         <Route path="/palindrome" element={<PalindromePage />} />
       
//       </Routes>
//     </BrowserRouter>
 
//   );
// }



// src/App.js
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import WeatherApp from './pages/WeatherApp';
import CounterPage from './pages/CounterPage';
import ThemePage from './pages/ThemePage';
import StopwatchPage from './pages/StopwatchPage';
import PrimePage from './pages/PrimePage';
import PalindromePage from './pages/PalindromePage';
import RegisterPage from './pages/RegisterPage';
import TodoPage from './pages/TodoPage';
import MapPage from './pages/MapPage';

// 🔹 Simple wrapper to add a Back button
// function WithBack({ children }) {
//   const navigate = useNavigate();
//   return (
//     <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
//       <button
//         onClick={() => navigate('/')}
//         style={{
//           position: 'absolute',
//           top: '20px',
//           left: '20px',
//           padding: '8px 12px',
//           borderRadius: '6px',
//           border: 'none',
//           background: '#000',
//           color: '#fff',
//           cursor: 'pointer',
//           zIndex: 1000,
//         }}
//       >
//         ⬅ Back
//       </button>
//       {children}
//     </div>
//   );
// }

// App.js - Back button wrapper with professional styling
function WithBack({ children }) {
  const navigate = useNavigate();
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      
      {/* Floating Glass Back Button */}
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'fixed',      // floats over page
          top: '20px',
          left: '20px',
          padding: '10px 16px',
          borderRadius: '12px',
          border: 'none',
          background: 'rgba(255, 255, 255, 0.15)', // glass effect
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: '#fff',
          fontWeight: '600',
          fontSize: '14px',
          cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
          transition: 'all 0.3s ease',
          zIndex: 1000,
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'}
      >
        ⬅ Back
      </button>

      {children}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home page (no back button) */}
        <Route path="/" element={<Home />} />

        {/* All other pages with back button */}
        <Route path="/weather" element={<WithBack><WeatherApp /></WithBack>} />
        <Route path="/counter" element={<WithBack><CounterPage /></WithBack>} />
        <Route path="/theme" element={<WithBack><ThemePage /></WithBack>} />
        <Route path="/stopwatch" element={<WithBack><StopwatchPage /></WithBack>} />
        <Route path="/prime" element={<WithBack><PrimePage /></WithBack>} />
        <Route path="/palindrome" element={<WithBack><PalindromePage /></WithBack>} />
        <Route path="/register" element={<WithBack><RegisterPage /></WithBack>} />
        <Route path="/todo" element={<WithBack><TodoPage /></WithBack>} />
        <Route path="/map" element={<WithBack><MapPage /></WithBack>} />

      </Routes>
    </BrowserRouter>
  );
}