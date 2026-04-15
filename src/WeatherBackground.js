import { useEffect, useRef } from 'react';

/* Draws animated particles on a canvas based on weather type */
export default function WeatherBackground({ type, isNight }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Rain ──────────────────────────────────────────────
    if (type === 'rain' || type === 'storm') {
      const count = type === 'storm' ? 200 : 130;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          len: Math.random() * 18 + 8,
          speed: Math.random() * 8 + 10,
          opacity: Math.random() * 0.4 + 0.2,
          width: Math.random() * 1 + 0.5,
        });
      }
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = type === 'storm' ? 'rgba(150,180,255,0.5)' : 'rgba(120,160,255,0.4)';
        particles.forEach(p => {
          ctx.globalAlpha = p.opacity;
          ctx.lineWidth = p.width;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.len * 0.25, p.y + p.len);
          ctx.stroke();
          p.y += p.speed;
          p.x -= p.speed * 0.25;
          if (p.y > canvas.height) { p.y = -p.len; p.x = Math.random() * canvas.width; }
        });
        ctx.globalAlpha = 1;

        // Lightning flash for storm
        if (type === 'storm' && Math.random() < 0.003) {
          ctx.fillStyle = 'rgba(255,255,255,0.04)';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        animRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    // ── Snow ──────────────────────────────────────────────
    else if (type === 'snow') {
      for (let i = 0; i < 120; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 3 + 1,
          speed: Math.random() * 1.5 + 0.5,
          drift: Math.random() * 0.8 - 0.4,
          opacity: Math.random() * 0.6 + 0.3,
          wobble: Math.random() * Math.PI * 2,
        });
      }
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          p.y += p.speed;
          p.wobble += 0.02;
          p.x += Math.sin(p.wobble) * 0.5 + p.drift;
          if (p.y > canvas.height) { p.y = -p.r; p.x = Math.random() * canvas.width; }
        });
        ctx.globalAlpha = 1;
        animRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    // ── Clear / Stars at night ────────────────────────────
    else if (type === 'clear' && isNight) {
      for (let i = 0; i < 160; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.7,
          r: Math.random() * 1.5 + 0.3,
          twinkle: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.04 + 0.01,
        });
      }
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          p.twinkle += p.speed;
          const alpha = 0.4 + Math.sin(p.twinkle) * 0.3;
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        animRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    // ── Clear day / floating dust motes ──────────────────
    else if (type === 'clear') {
      for (let i = 0; i < 40; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.15 + 0.05,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
        });
      }
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = '#FFD700';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        });
        ctx.globalAlpha = 1;
        animRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    // ── Fog / cloudy drifting mist ────────────────────────
    else if (type === 'fog' || type === 'cloudy') {
      for (let i = 0; i < 12; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 80 + 60,
          opacity: Math.random() * 0.06 + 0.02,
          speed: (Math.random() - 0.5) * 0.2,
        });
      }
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          ctx.globalAlpha = p.opacity;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, 'rgba(255,255,255,1)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          p.x += p.speed;
          if (p.x > canvas.width + p.r) p.x = -p.r;
          if (p.x < -p.r) p.x = canvas.width + p.r;
        });
        ctx.globalAlpha = 1;
        animRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [type, isNight]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
