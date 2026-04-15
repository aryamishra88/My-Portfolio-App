











// import { Link } from 'react-router-dom';
// import { useState, useEffect } from 'react';
// import profilePic from '../assets/profile.jpg'; // ← save your photo as src/assets/profile.jpg

// const PROFILE = {
//   name: 'Arya Mishra',
//   role: 'Frontend Developer',
//   tag: 'Open Source Contributor',
//   college: 'United College of Engineering & Research',
//   email: 'aryamishra521@gmail.com',
//   linkedin: 'https://www.linkedin.com/in/arya-mishra-aa47b2332/',
//   github: 'https://github.com/aryamishra88',
//   bio: 'Passionate about building beautiful, functional web experiences. I love turning ideas into clean, interactive React applications.',
// };

// const SKILLS = ['React', 'JavaScript', 'HTML/CSS', 'Git', 'REST APIs', 'DSA Learner'];

// const projects = [
//   { path: '/weather',   icon: '🌦️', title: 'Weather App',     desc: 'Real-time weather with forecasts, UV index, air quality & animated backgrounds.',       tags: ['API', 'Live Data'],       color: '#5eead4', glow: 'rgba(94,234,212,0.15)',  border: 'rgba(94,234,212,0.25)'  },
//   { path: '/counter',   icon: '🔢', title: 'Counter Studio',   desc: 'Advanced counter with auto-mode, step control, history log & keyboard shortcuts.',       tags: ['Interactive', 'Keyboard'],color: '#818cf8', glow: 'rgba(129,140,248,0.15)', border: 'rgba(129,140,248,0.25)' },
//   { path: '/theme',     icon: '🌙', title: 'Theme Switcher',   desc: 'Dynamic light/dark theme switcher with smooth transitions and live preview.',             tags: ['UI/UX', 'Themes'],        color: '#f472b6', glow: 'rgba(244,114,182,0.15)', border: 'rgba(244,114,182,0.25)' },
//   { path: '/stopwatch', icon: '⏱️', title: 'Stopwatch',        desc: 'Precision stopwatch with lap tracking, split times and export functionality.',            tags: ['Timing', 'Laps'],         color: '#fbbf24', glow: 'rgba(251,191,36,0.15)',  border: 'rgba(251,191,36,0.25)'  },
//   { path: '/prime',     icon: '🔍', title: 'Prime Checker',    desc: 'Instantly verify prime numbers with visual factor breakdown and number facts.',            tags: ['Math', 'Algorithm'],      color: '#34d399', glow: 'rgba(52,211,153,0.15)',  border: 'rgba(52,211,153,0.25)'  },
//   { path: '/palindrome',icon: '🔤', title: 'Palindrome',       desc: 'Check if words or sentences are palindromes with character-by-character analysis.',       tags: ['String', 'Logic'],        color: '#fb923c', glow: 'rgba(251,146,60,0.15)',  border: 'rgba(251,146,60,0.25)'  },
//   { path: '/register',  icon: '📝', title: 'Register Form',    desc: 'Validated registration form with real-time feedback and smooth error handling.',          tags: ['Form', 'Validation'],     color: '#e879f9', glow: 'rgba(232,121,249,0.15)', border: 'rgba(232,121,249,0.25)' },
//   { path: '/todo',      icon: '✅', title: 'Todo App',         desc: 'Task manager with priorities, categories, due dates and completion tracking.',            tags: ['Productivity', 'CRUD'],   color: '#60a5fa', glow: 'rgba(96,165,250,0.15)',  border: 'rgba(96,165,250,0.25)'  },
//   { path: '/map',       icon: '🌍', title: 'World Map',        desc: 'Interactive world map explorer with country info, zoom and region highlights.',           tags: ['Maps', 'Geography'],      color: '#5eead4', glow: 'rgba(94,234,212,0.15)',  border: 'rgba(94,234,212,0.25)'  },
// ];

// // ── Social Button ──────────────────────────────────────────────────────────────
// function SocialBtn({ href, icon, label, color, bg, onClick }) {
//   const [hov, setHov] = useState(false);
//   const Tag = href ? 'a' : 'button';
//   const extra = href ? { href, target: '_blank', rel: 'noreferrer' } : { onClick, type: 'button' };
//   return (
//     <Tag {...extra} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 18px', borderRadius: 12, background: hov ? bg : 'rgba(255,255,255,0.06)', border: `1px solid ${hov ? color : 'rgba(255,255,255,0.1)'}`, color: hov ? color : 'rgba(226,232,240,0.75)', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.22s ease', transform: hov ? 'translateY(-2px)' : 'none', fontFamily: "'DM Sans',sans-serif" }}
//       onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
//       <span style={{ fontSize: '1rem' }}>{icon}</span> {label}
//     </Tag>
//   );
// }

// // ── Project Card ───────────────────────────────────────────────────────────────
// function ProjectCard({ p, index }) {
//   const [hov, setHov] = useState(false);
//   return (
//     <Link to={p.path} style={{ textDecoration: 'none', display: 'block', animation: `fadeUp 0.5s ease ${index * 0.06}s both` }}
//       onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
//       <div style={{ background: hov ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)', border: `1px solid ${hov ? p.border : 'rgba(255,255,255,0.08)'}`, borderRadius: 18, padding: '1.4rem', backdropFilter: 'blur(12px)', transition: 'all 0.28s ease', transform: hov ? 'translateY(-5px)' : 'translateY(0)', boxShadow: hov ? `0 16px 40px ${p.glow}` : 'none', height: '100%', position: 'relative', overflow: 'hidden', minHeight: 190 }}>
//         <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: hov ? `linear-gradient(90deg,transparent,${p.color},transparent)` : 'transparent', transition: 'background 0.3s' }} />
//         <div style={{ width: 46, height: 46, borderRadius: 12, background: p.glow, border: `1px solid ${p.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '0.85rem', transition: 'transform 0.3s', transform: hov ? 'scale(1.12) rotate(-5deg)' : 'scale(1)' }}>{p.icon}</div>
//         <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '0.95rem', fontWeight: 800, color: hov ? p.color : '#e2e8f0', marginBottom: 5, transition: 'color 0.25s' }}>{p.title}</div>
//         <div style={{ fontSize: '0.76rem', color: 'rgba(226,232,240,0.5)', lineHeight: 1.6, marginBottom: '0.85rem' }}>{p.desc}</div>
//         <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
//           {p.tags.map(t => <span key={t} style={{ fontSize: '0.61rem', fontWeight: 600, padding: '2px 8px', borderRadius: 99, background: p.glow, border: `1px solid ${p.border}`, color: p.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{t}</span>)}
//         </div>
//         <div style={{ position: 'absolute', bottom: '1.2rem', right: '1.2rem', color: p.color, opacity: hov ? 1 : 0, transform: hov ? 'translate(0,0)' : 'translate(-4px,4px)', transition: 'all 0.25s', fontSize: '0.9rem' }}>→</div>
//       </div>
//     </Link>
//   );
// }

// // ── Main ───────────────────────────────────────────────────────────────────────
// export default function Home() {
//   const [scrolled, setScrolled] = useState(false);
//   const [time, setTime] = useState(new Date());
//   const [copied, setCopied] = useState(false);

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 30);
//     window.addEventListener('scroll', fn);
//     return () => window.removeEventListener('scroll', fn);
//   }, []);

//   useEffect(() => {
//     const t = setInterval(() => setTime(new Date()), 1000);
//     return () => clearInterval(t);
//   }, []);

//   const greeting = () => {
//     const h = time.getHours();
//     if (h < 12) return '☀️ Good Morning';
//     if (h < 17) return '🌤️ Good Afternoon';
//     return '🌙 Good Evening';
//   };

//   const copyEmail = () => {
//     navigator.clipboard.writeText(PROFILE.email);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2200);
//   };

//   return (
//     <div style={S.root}>
//       {/* Auroras */}
//       <div style={S.aurora1} /><div style={S.aurora2} /><div style={S.aurora3} />

//       {/* ── Navbar ── */}
//       <nav style={{ ...S.navbar, background: scrolled ? 'rgba(6,9,20,0.9)' : 'transparent', borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none' }}>
//         {/* Profile chip */}
//         <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//           <img src={profilePic} alt="Arya" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', objectPosition: 'top', border: '2px solid rgba(94,234,212,0.4)', flexShrink: 0 }} />
//           <div>
//             <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '0.9rem', fontWeight: 800, background: 'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1.1 }}>Arya Mishra</div>
//             <div style={{ fontSize: '0.6rem', color: 'rgba(226,232,240,0.4)', letterSpacing: '0.04em' }}>Frontend Developer</div>
//           </div>
//         </div>

//         {/* Nav links pill */}
//         <div style={S.navLinks}>
//           {projects.slice(0, 7).map(p => (
//             <Link key={p.path} to={p.path} style={S.navLink}
//               onMouseEnter={e => e.target.style.color = '#5eead4'}
//               onMouseLeave={e => e.target.style.color = 'rgba(226,232,240,0.5)'}>{p.title}</Link>
//           ))}
//         </div>

//         <div style={S.clockBadge}>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
//       </nav>

//       {/* ── Hero ── */}
//       <section style={S.hero}>
//         <div style={S.heroInner}>

//           {/* LEFT */}
//           <div style={S.heroLeft}>
//             <div style={S.greetingBadge}>
//               <span style={S.liveDot} />
//               {greeting()} · {time.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
//             </div>

//             <h1 style={S.heroName}>
//               Hi, I'm<br />
//               <span style={S.nameGradient}>Arya Mishra</span>
//             </h1>

//             <div style={S.roleRow}>
//               <span style={S.roleBadge}>💻 {PROFILE.role}</span>
//               <span style={S.roleBadge}>🌱 {PROFILE.tag}</span>
//             </div>

//             <p style={S.heroBio}>{PROFILE.bio}</p>

//             <div style={{ fontSize: '0.78rem', color: 'rgba(226,232,240,0.38)', marginBottom: '1.8rem', display: 'flex', alignItems: 'center', gap: 7 }}>
//               <span style={{ fontSize: '1rem' }}>🎓</span>
//               <span>{PROFILE.college}</span>
//             </div>

//             {/* Social buttons */}
//             <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: '1.5rem' }}>
//               <SocialBtn href={PROFILE.linkedin} icon="🔗" label="LinkedIn" color="#60a5fa" bg="rgba(96,165,250,0.1)" />
//               <SocialBtn href={PROFILE.github}   icon="🐙" label="GitHub"   color="#e2e8f0" bg="rgba(255,255,255,0.08)" />
//               <SocialBtn icon={copied ? '✅' : '📧'} label={copied ? 'Copied!' : 'Copy Email'} color="#5eead4" bg="rgba(94,234,212,0.1)" onClick={copyEmail} />
//             </div>

//             {/* Skill chips */}
//             <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
//               {SKILLS.map(s => (
//                 <span key={s} style={{ fontSize: '0.72rem', fontWeight: 600, padding: '4px 13px', borderRadius: 99, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(226,232,240,0.65)', letterSpacing: '0.03em' }}>{s}</span>
//               ))}
//             </div>
//           </div>

//           {/* RIGHT — Photo */}
//           <div style={S.heroRight}>
//             <div style={S.ring1} />
//             <div style={S.ring2} />
//             <div style={S.ring3} />

//             <div style={S.photoWrap}>
//               <img src={profilePic} alt="Arya Mishra" style={S.profileImg} />
//               <div style={S.photoGlow} />
//             </div>

//             {/* Floating badges */}
//             {[
//               { label: '⚛️ React Dev',     top: '5%',  right: '-2%',  delay: '0s'   },
//               { label: `🚀 ${projects.length} Projects`, bottom: '12%', left: '-6%', delay: '1.5s' },
//               { label: '💡 Open Source',   bottom: '38%', right: '-8%', delay: '0.8s' },
//             ].map(b => (
//               <div key={b.label} style={{ ...S.floatBadge, top: b.top, right: b.right, bottom: b.bottom, left: b.left, animationDelay: b.delay }}>
//                 {b.label}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Stats bar */}
//         <div style={S.statsRow}>
//           {[
//             { icon: '🚀', value: projects.length, label: 'Projects Built' },
//             { icon: '⚛️', value: '1+',            label: 'Years in React' },
//             { icon: '🌱', value: 'Active',         label: 'Open Source'   },
//             { icon: '🎓', value: 'B.Tech',         label: 'CS Engineering'},
//           ].map((s, i) => (
//             <div key={s.label} style={{ ...S.statItem, borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
//               <span style={{ fontSize: '1.3rem' }}>{s.icon}</span>
//               <div style={S.statValue}>{s.value}</div>
//               <div style={S.statLabel}>{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ── Projects ── */}
//       <section style={S.projectsSection}>
//         <div style={S.sectionHeader}>
//           <div style={S.sectionPill}>My Work</div>
//           <h2 style={S.sectionTitle}>Featured Projects</h2>
//           <p style={S.sectionSub}>A collection of interactive React applications I've built</p>
//         </div>
//         <div style={S.grid}>
//           {projects.map((p, i) => <ProjectCard key={p.path} p={p} index={i} />)}
//         </div>
//       </section>

//       {/* ── Footer ── */}
//       <footer style={S.footer}>
//         <div style={S.footerInner}>
//           <img src={profilePic} alt="" style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', objectPosition: 'top', border: '2px solid rgba(94,234,212,0.3)', marginBottom: '0.75rem' }} />
//           <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.1rem', fontWeight: 800, background: 'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 4 }}>Let's Connect</div>
//           <div style={{ fontSize: '0.8rem', color: 'rgba(226,232,240,0.38)', marginBottom: '1.3rem' }}>Open to opportunities, collaborations & open source contributions</div>
//           <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
//             <SocialBtn href={PROFILE.linkedin}            icon="🔗" label="LinkedIn"          color="#60a5fa" bg="rgba(96,165,250,0.1)"   />
//             <SocialBtn href={PROFILE.github}              icon="🐙" label="GitHub"             color="#e2e8f0" bg="rgba(255,255,255,0.08)" />
//             <SocialBtn href={`mailto:${PROFILE.email}`}   icon="📧" label={PROFILE.email}      color="#5eead4" bg="rgba(94,234,212,0.1)"   />
//           </div>
//           <div style={{ marginTop: '2rem', fontSize: '0.7rem', color: 'rgba(226,232,240,0.18)' }}>© 2025 Arya Mishra · Built with React</div>
//         </div>
//       </footer>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//         body { margin: 0; background: #060914; }
//         @keyframes fadeUp    { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes float     { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
//         @keyframes spin      { from { transform:rotate(0deg); }   to { transform:rotate(360deg); }   }
//         @keyframes spinR     { from { transform:rotate(0deg); }   to { transform:rotate(-360deg); }  }
//         @keyframes pulse     { 0%,100% { box-shadow:0 0 0 0 rgba(94,234,212,0.5); } 50% { box-shadow:0 0 0 7px rgba(94,234,212,0); } }
//         @keyframes auroraM1  { from { transform:translate(0,0) scale(1); }   to { transform:translate(4%,6%) scale(1.1); }  }
//         @keyframes auroraM2  { from { transform:translate(0,0); }            to { transform:translate(-3%,-5%); }           }
//         @keyframes auroraM3  { from { transform:translate(0,0); }            to { transform:translate(5%,-4%); }            }
//         ::-webkit-scrollbar       { width:5px; }
//         ::-webkit-scrollbar-track { background:transparent; }
//         ::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.12); border-radius:99px; }
//       `}</style>
//     </div>
//   );
// }

// // ── Styles ─────────────────────────────────────────────────────────────────────
// const S = {
//   root: { minHeight:'100vh', background:'#060914', fontFamily:"'DM Sans',sans-serif", color:'#e2e8f0', position:'relative', overflowX:'hidden' },

//   aurora1: { position:'fixed', top:'-20%', left:'-10%', width:'60%', height:'60%', background:'radial-gradient(ellipse,rgba(94,234,212,0.11) 0%,transparent 70%)', pointerEvents:'none', zIndex:0, animation:'auroraM1 14s ease-in-out infinite alternate' },
//   aurora2: { position:'fixed', bottom:'-20%', right:'-10%', width:'55%', height:'55%', background:'radial-gradient(ellipse,rgba(129,140,248,0.09) 0%,transparent 70%)', pointerEvents:'none', zIndex:0, animation:'auroraM2 18s ease-in-out infinite alternate' },
//   aurora3: { position:'fixed', top:'40%', left:'30%', width:'40%', height:'40%', background:'radial-gradient(ellipse,rgba(244,114,182,0.06) 0%,transparent 70%)', pointerEvents:'none', zIndex:0, animation:'auroraM3 22s ease-in-out infinite alternate' },

//   navbar:    { position:'fixed', top:0, left:0, right:0, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 2.5rem', height:62, zIndex:100, transition:'all 0.3s ease' },
//   navLinks:  { display:'flex', gap:2, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:99, padding:'4px 6px' },
//   navLink:   { textDecoration:'none', color:'rgba(226,232,240,0.5)', fontSize:'0.76rem', fontWeight:500, padding:'5px 11px', borderRadius:99, transition:'color 0.2s', whiteSpace:'nowrap' },
//   clockBadge:{ fontFamily:"'Syne',sans-serif", fontSize:'0.82rem', fontWeight:700, color:'rgba(226,232,240,0.38)', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:99, padding:'5px 14px', letterSpacing:'0.05em' },

//   hero:      { position:'relative', zIndex:2, maxWidth:1200, margin:'0 auto', padding:'9rem 2rem 4rem', animation:'fadeUp 0.6s ease both' },
//   heroInner: { display:'flex', alignItems:'center', justifyContent:'space-between', gap:'3rem', marginBottom:'3rem', flexWrap:'wrap' },
//   heroLeft:  { flex:1, minWidth:300, maxWidth:560 },

//   greetingBadge: { display:'inline-flex', alignItems:'center', gap:8, background:'rgba(94,234,212,0.08)', border:'1px solid rgba(94,234,212,0.2)', borderRadius:99, padding:'6px 16px', fontSize:'0.77rem', color:'#5eead4', letterSpacing:'0.04em', fontWeight:500, marginBottom:'1.2rem' },
//   liveDot:       { width:7, height:7, borderRadius:'50%', background:'#5eead4', display:'inline-block', animation:'pulse 2s ease infinite' },

//   heroName:     { fontFamily:"'Syne',sans-serif", fontSize:'clamp(2.4rem,4vw,3.8rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.03em', color:'#e2e8f0', marginBottom:'1rem' },
//   nameGradient: { background:'linear-gradient(135deg,#5eead4 0%,#818cf8 50%,#f472b6 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' },

//   roleRow:  { display:'flex', flexWrap:'wrap', gap:8, marginBottom:'1.1rem' },
//   roleBadge:{ fontSize:'0.77rem', fontWeight:600, padding:'5px 14px', borderRadius:99, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(226,232,240,0.72)' },
//   heroBio:  { fontSize:'0.9rem', color:'rgba(226,232,240,0.52)', lineHeight:1.75, marginBottom:'1rem', maxWidth:460 },

//   heroRight: { position:'relative', width:320, height:360, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' },
//   ring1:     { position:'absolute', width:300, height:300, borderRadius:'50%', border:'1px solid rgba(94,234,212,0.12)',  animation:'spin  20s linear infinite' },
//   ring2:     { position:'absolute', width:260, height:260, borderRadius:'50%', border:'1px dashed rgba(129,140,248,0.14)', animation:'spinR 15s linear infinite' },
//   ring3:     { position:'absolute', width:220, height:220, borderRadius:'50%', border:'1px solid rgba(244,114,182,0.07)' },

//   photoWrap:  { position:'relative', width:190, height:190, zIndex:2 },
//   profileImg: { width:190, height:190, borderRadius:'50%', objectFit:'cover', objectPosition:'top', border:'3px solid rgba(94,234,212,0.4)', boxShadow:'0 0 40px rgba(94,234,212,0.2),0 0 80px rgba(129,140,248,0.1)' },
//   photoGlow:  { position:'absolute', inset:-20, borderRadius:'50%', background:'radial-gradient(circle,rgba(94,234,212,0.12) 0%,transparent 70%)', pointerEvents:'none', zIndex:-1 },

//   floatBadge: { position:'absolute', zIndex:3, display:'flex', alignItems:'center', gap:6, background:'rgba(8,12,26,0.88)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:12, padding:'7px 13px', fontSize:'0.73rem', fontWeight:600, color:'#e2e8f0', backdropFilter:'blur(10px)', animation:'float 4s ease-in-out infinite', whiteSpace:'nowrap' },

//   statsRow:  { display:'flex', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:18, overflow:'hidden' },
//   statItem:  { flex:1, textAlign:'center', padding:'1.1rem 1rem', display:'flex', flexDirection:'column', alignItems:'center', gap:4 },
//   statValue: { fontFamily:"'Syne',sans-serif", fontSize:'1.35rem', fontWeight:800, background:'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' },
//   statLabel: { fontSize:'0.65rem', color:'rgba(226,232,240,0.35)', textTransform:'uppercase', letterSpacing:'0.06em' },

//   projectsSection: { position:'relative', zIndex:2, maxWidth:1200, margin:'0 auto', padding:'0 2rem 5rem' },
//   sectionHeader:   { textAlign:'center', marginBottom:'2.5rem' },
//   sectionPill:     { display:'inline-block', fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'#5eead4', background:'rgba(94,234,212,0.08)', border:'1px solid rgba(94,234,212,0.2)', borderRadius:99, padding:'4px 14px', marginBottom:'0.7rem' },
//   sectionTitle:    { fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.5rem,3vw,2.2rem)', fontWeight:800, letterSpacing:'-0.02em', color:'#e2e8f0', marginBottom:'0.5rem' },
//   sectionSub:      { fontSize:'0.86rem', color:'rgba(226,232,240,0.42)' },
//   grid:            { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:13 },

//   footer:      { position:'relative', zIndex:2, borderTop:'1px solid rgba(255,255,255,0.06)', padding:'3rem 2rem' },
//   footerInner: { maxWidth:560, margin:'0 auto', textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center' },
// };










import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import profilePic from '../assets/profile.jpg';

const PROFILE = {
  name: 'Arya Mishra',
  role: 'Frontend Developer',
  tag: 'Open Source Contributor',
  college: 'United College of Engineering & Research',
  email: 'aryamishra521@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arya-mishra-aa47b2332/',
  github: 'https://github.com/aryamishra88',
  bio: 'Passionate about building beautiful, functional web experiences. I love turning ideas into clean, interactive React applications.',
};

const SKILLS = ['React', 'JavaScript', 'HTML/CSS', 'Git', 'REST APIs', 'DSA Learner'];

const projects = [
  { path: '/weather',    icon: '🌦️', title: 'Weather App',    desc: 'Real-time weather with forecasts, UV index, air quality & animated backgrounds.',     tags: ['API', 'Live Data'],        color: '#5eead4', glow: 'rgba(94,234,212,0.15)',  border: 'rgba(94,234,212,0.25)'  },
  { path: '/counter',    icon: '🔢', title: 'Counter Studio',  desc: 'Advanced counter with auto-mode, step control, history log & keyboard shortcuts.',     tags: ['Interactive', 'Keyboard'], color: '#818cf8', glow: 'rgba(129,140,248,0.15)', border: 'rgba(129,140,248,0.25)' },
  { path: '/theme',      icon: '🌙', title: 'Theme Switcher',  desc: 'Dynamic light/dark theme switcher with smooth transitions and live preview.',           tags: ['UI/UX', 'Themes'],         color: '#f472b6', glow: 'rgba(244,114,182,0.15)', border: 'rgba(244,114,182,0.25)' },
  { path: '/stopwatch',  icon: '⏱️', title: 'Stopwatch',       desc: 'Precision stopwatch with lap tracking, split times and export functionality.',          tags: ['Timing', 'Laps'],          color: '#fbbf24', glow: 'rgba(251,191,36,0.15)',  border: 'rgba(251,191,36,0.25)'  },
  { path: '/prime',      icon: '🔍', title: 'Prime Checker',   desc: 'Instantly verify prime numbers with visual factor breakdown and number facts.',          tags: ['Math', 'Algorithm'],       color: '#34d399', glow: 'rgba(52,211,153,0.15)',  border: 'rgba(52,211,153,0.25)'  },
  { path: '/palindrome', icon: '🔤', title: 'Palindrome',      desc: 'Check if words or sentences are palindromes with character-by-character analysis.',     tags: ['String', 'Logic'],         color: '#fb923c', glow: 'rgba(251,146,60,0.15)',  border: 'rgba(251,146,60,0.25)'  },
  { path: '/register',   icon: '📝', title: 'Register Form',   desc: 'Validated registration form with real-time feedback and smooth error handling.',        tags: ['Form', 'Validation'],      color: '#e879f9', glow: 'rgba(232,121,249,0.15)', border: 'rgba(232,121,249,0.25)' },
  { path: '/todo',       icon: '✅', title: 'Todo App',        desc: 'Task manager with priorities, categories, due dates and completion tracking.',          tags: ['Productivity', 'CRUD'],    color: '#60a5fa', glow: 'rgba(96,165,250,0.15)',  border: 'rgba(96,165,250,0.25)'  },
  { path: '/map',        icon: '🌍', title: 'World Map',       desc: 'Interactive world map explorer with country info, zoom and region highlights.',         tags: ['Maps', 'Geography'],       color: '#5eead4', glow: 'rgba(94,234,212,0.15)',  border: 'rgba(94,234,212,0.25)'  },
];

// ── Theme tokens ───────────────────────────────────────────────────────────────
const T = {
  dark: {
    bg:           '#060914',
    rootBg:       'linear-gradient(160deg,#060914 0%,#080c1a 100%)',
    text:         '#e2e8f0',
    textMuted:    'rgba(226,232,240,0.5)',
    textFaint:    'rgba(226,232,240,0.35)',
    cardBg:       'rgba(255,255,255,0.04)',
    cardBgHov:    'rgba(255,255,255,0.08)',
    cardBorder:   'rgba(255,255,255,0.08)',
    navBg:        'rgba(6,9,20,0.9)',
    navBorder:    'rgba(255,255,255,0.07)',
    pillBg:       'rgba(255,255,255,0.04)',
    pillBorder:   'rgba(255,255,255,0.07)',
    chipBg:       'rgba(255,255,255,0.05)',
    chipBorder:   'rgba(255,255,255,0.1)',
    chipColor:    'rgba(226,232,240,0.65)',
    socialBg:     'rgba(255,255,255,0.06)',
    socialBorder: 'rgba(255,255,255,0.1)',
    socialColor:  'rgba(226,232,240,0.75)',
    statsBg:      'rgba(255,255,255,0.03)',
    statsBorder:  'rgba(255,255,255,0.07)',
    floatBg:      'rgba(8,12,26,0.88)',
    floatBorder:  'rgba(255,255,255,0.12)',
    footerBorder: 'rgba(255,255,255,0.06)',
    scrollThumb:  'rgba(255,255,255,0.12)',
    toggleBg:     'rgba(255,255,255,0.06)',
    toggleBorder: 'rgba(255,255,255,0.12)',
  },
  light: {
    bg:           '#f0f4ff',
    rootBg:       'linear-gradient(160deg,#e8eef8 0%,#f0f4ff 100%)',
    text:         '#0f172a',
    textMuted:    'rgba(15,23,42,0.55)',
    textFaint:    'rgba(15,23,42,0.38)',
    cardBg:       'rgba(255,255,255,0.7)',
    cardBgHov:    'rgba(255,255,255,0.95)',
    cardBorder:   'rgba(0,0,0,0.08)',
    navBg:        'rgba(240,244,255,0.92)',
    navBorder:    'rgba(0,0,0,0.07)',
    pillBg:       'rgba(255,255,255,0.6)',
    pillBorder:   'rgba(0,0,0,0.08)',
    chipBg:       'rgba(255,255,255,0.8)',
    chipBorder:   'rgba(0,0,0,0.1)',
    chipColor:    'rgba(15,23,42,0.65)',
    socialBg:     'rgba(255,255,255,0.7)',
    socialBorder: 'rgba(0,0,0,0.1)',
    socialColor:  'rgba(15,23,42,0.75)',
    statsBg:      'rgba(255,255,255,0.5)',
    statsBorder:  'rgba(0,0,0,0.07)',
    floatBg:      'rgba(255,255,255,0.92)',
    floatBorder:  'rgba(0,0,0,0.1)',
    footerBorder: 'rgba(0,0,0,0.07)',
    scrollThumb:  'rgba(0,0,0,0.15)',
    toggleBg:     'rgba(0,0,0,0.06)',
    toggleBorder: 'rgba(0,0,0,0.12)',
  },
};

// ── Theme Toggle Button ────────────────────────────────────────────────────────
function ThemeToggle({ theme, onToggle, tok }) {
  const [hov, setHov] = useState(false);
  const isDark = theme === 'dark';
  return (
    <button
      onClick={onToggle}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 7,
        padding: '6px 14px', borderRadius: 99,
        background: hov
          ? (isDark ? 'rgba(251,191,36,0.15)' : 'rgba(129,140,248,0.15)')
          : tok.toggleBg,
        border: `1px solid ${hov
          ? (isDark ? 'rgba(251,191,36,0.4)' : 'rgba(129,140,248,0.4)')
          : tok.toggleBorder}`,
        color: hov
          ? (isDark ? '#fbbf24' : '#818cf8')
          : tok.textMuted,
        cursor: 'pointer',
        fontSize: '0.78rem', fontWeight: 600,
        fontFamily: "'DM Sans',sans-serif",
        transition: 'all 0.22s ease',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontSize: '1rem', transition: 'transform 0.4s ease', transform: hov ? 'rotate(20deg)' : 'rotate(0deg)', display: 'inline-block' }}>
        {isDark ? '☀️' : '🌙'}
      </span>
      {isDark ? 'Light' : 'Dark'}
    </button>
  );
}

// ── Social Button ──────────────────────────────────────────────────────────────
function SocialBtn({ href, icon, label, color, bg, onClick, tok }) {
  const [hov, setHov] = useState(false);
  const Tag = href ? 'a' : 'button';
  const extra = href ? { href, target: '_blank', rel: 'noreferrer' } : { onClick, type: 'button' };
  return (
    <Tag {...extra}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '9px 18px', borderRadius: 12,
        background: hov ? bg : tok.socialBg,
        border: `1px solid ${hov ? color : tok.socialBorder}`,
        color: hov ? color : tok.socialColor,
        textDecoration: 'none', fontSize: '0.82rem', fontWeight: 600,
        cursor: 'pointer', transition: 'all 0.22s ease',
        transform: hov ? 'translateY(-2px)' : 'none',
        fontFamily: "'DM Sans',sans-serif",
      }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <span style={{ fontSize: '1rem' }}>{icon}</span> {label}
    </Tag>
  );
}

// ── Project Card ───────────────────────────────────────────────────────────────
function ProjectCard({ p, index, tok }) {
  const [hov, setHov] = useState(false);
  return (
    <Link to={p.path}
      style={{ textDecoration: 'none', display: 'block', animation: `fadeUp 0.5s ease ${index * 0.06}s both` }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={{
        background: hov ? tok.cardBgHov : tok.cardBg,
        border: `1px solid ${hov ? p.border : tok.cardBorder}`,
        borderRadius: 18, padding: '1.4rem',
        backdropFilter: 'blur(12px)',
        transition: 'all 0.28s ease',
        transform: hov ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: hov ? `0 16px 40px ${p.glow}` : 'none',
        height: '100%', position: 'relative', overflow: 'hidden', minHeight: 190,
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: hov ? `linear-gradient(90deg,transparent,${p.color},transparent)` : 'transparent', transition: 'background 0.3s' }} />
        <div style={{ width: 46, height: 46, borderRadius: 12, background: p.glow, border: `1px solid ${p.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '0.85rem', transition: 'transform 0.3s', transform: hov ? 'scale(1.12) rotate(-5deg)' : 'scale(1)' }}>{p.icon}</div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '0.95rem', fontWeight: 800, color: hov ? p.color : tok.text, marginBottom: 5, transition: 'color 0.25s' }}>{p.title}</div>
        <div style={{ fontSize: '0.76rem', color: tok.textMuted, lineHeight: 1.6, marginBottom: '0.85rem' }}>{p.desc}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {p.tags.map(t => <span key={t} style={{ fontSize: '0.61rem', fontWeight: 600, padding: '2px 8px', borderRadius: 99, background: p.glow, border: `1px solid ${p.border}`, color: p.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{t}</span>)}
        </div>
        <div style={{ position: 'absolute', bottom: '1.2rem', right: '1.2rem', color: p.color, opacity: hov ? 1 : 0, transform: hov ? 'translate(0,0)' : 'translate(-4px,4px)', transition: 'all 0.25s', fontSize: '0.9rem' }}>→</div>
      </div>
    </Link>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────────
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime]         = useState(new Date());
  const [copied, setCopied]     = useState(false);
  const [theme, setTheme]       = useState(() => localStorage.getItem('portfolioTheme') || 'dark');

  const tok = T[theme];
  const isDark = theme === 'dark';

  // Persist theme
  useEffect(() => { localStorage.setItem('portfolioTheme', theme); }, [theme]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const greeting = () => {
    const h = time.getHours();
    if (h < 12) return '☀️ Good Morning';
    if (h < 17) return '🌤️ Good Afternoon';
    return '🌙 Good Evening';
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div style={{ minHeight: '100vh', background: tok.rootBg, fontFamily: "'DM Sans',sans-serif", color: tok.text, position: 'relative', overflowX: 'hidden', transition: 'background 0.4s ease, color 0.3s ease' }}>

      {/* Auroras — only in dark mode */}
      {isDark && (
        <>
          <div style={{ position:'fixed', top:'-20%', left:'-10%', width:'60%', height:'60%', background:'radial-gradient(ellipse,rgba(94,234,212,0.11) 0%,transparent 70%)', pointerEvents:'none', zIndex:0, animation:'auroraM1 14s ease-in-out infinite alternate' }} />
          <div style={{ position:'fixed', bottom:'-20%', right:'-10%', width:'55%', height:'55%', background:'radial-gradient(ellipse,rgba(129,140,248,0.09) 0%,transparent 70%)', pointerEvents:'none', zIndex:0, animation:'auroraM2 18s ease-in-out infinite alternate' }} />
          <div style={{ position:'fixed', top:'40%', left:'30%', width:'40%', height:'40%', background:'radial-gradient(ellipse,rgba(244,114,182,0.06) 0%,transparent 70%)', pointerEvents:'none', zIndex:0, animation:'auroraM3 22s ease-in-out infinite alternate' }} />
        </>
      )}

      {/* Light mode decorative blobs */}
      {!isDark && (
        <>
          <div style={{ position:'fixed', top:'-10%', left:'-5%', width:'50%', height:'50%', background:'radial-gradient(ellipse,rgba(94,234,212,0.08) 0%,transparent 70%)', pointerEvents:'none', zIndex:0 }} />
          <div style={{ position:'fixed', bottom:'-10%', right:'-5%', width:'45%', height:'45%', background:'radial-gradient(ellipse,rgba(129,140,248,0.07) 0%,transparent 70%)', pointerEvents:'none', zIndex:0 }} />
        </>
      )}

      {/* ── Navbar ── */}
      <nav style={{ position:'fixed', top:0, left:0, right:0, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 2.5rem', height:62, zIndex:100, transition:'all 0.3s ease', background: scrolled ? tok.navBg : 'transparent', borderBottom: scrolled ? `1px solid ${tok.navBorder}` : '1px solid transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none' }}>

        {/* Profile chip */}
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <img src={profilePic} alt="Arya" style={{ width:36, height:36, borderRadius:'50%', objectFit:'cover', objectPosition:'top', border:'2px solid rgba(94,234,212,0.4)', flexShrink:0 }} />
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'0.9rem', fontWeight:800, background:'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1.1 }}>Arya Mishra</div>
            <div style={{ fontSize:'0.6rem', color:tok.textFaint, letterSpacing:'0.04em' }}>Frontend Developer</div>
          </div>
        </div>

        {/* Nav links */}
        <div style={{ display:'flex', gap:2, background:tok.pillBg, border:`1px solid ${tok.pillBorder}`, borderRadius:99, padding:'4px 6px' }}>
          {projects.slice(0, 7).map(p => (
            <Link key={p.path} to={p.path}
              style={{ textDecoration:'none', color:tok.textMuted, fontSize:'0.76rem', fontWeight:500, padding:'5px 11px', borderRadius:99, transition:'color 0.2s', whiteSpace:'nowrap' }}
              onMouseEnter={e => e.target.style.color = '#5eead4'}
              onMouseLeave={e => e.target.style.color = tok.textMuted}
            >{p.title}</Link>
          ))}
        </div>

        {/* Right side: clock + theme toggle */}
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <ThemeToggle theme={theme} onToggle={toggleTheme} tok={tok} />
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'0.82rem', fontWeight:700, color:tok.textFaint, background:tok.pillBg, border:`1px solid ${tok.pillBorder}`, borderRadius:99, padding:'5px 14px', letterSpacing:'0.05em' }}>
            {time.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })}
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ position:'relative', zIndex:2, maxWidth:1200, margin:'0 auto', padding:'9rem 2rem 4rem', animation:'fadeUp 0.6s ease both' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'3rem', marginBottom:'3rem', flexWrap:'wrap' }}>

          {/* LEFT */}
          <div style={{ flex:1, minWidth:300, maxWidth:560 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(94,234,212,0.08)', border:'1px solid rgba(94,234,212,0.2)', borderRadius:99, padding:'6px 16px', fontSize:'0.77rem', color:'#5eead4', letterSpacing:'0.04em', fontWeight:500, marginBottom:'1.2rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#5eead4', display:'inline-block', animation:'pulse 2s ease infinite' }} />
              {greeting()} · {time.toLocaleDateString('en-US', { weekday:'long', month:'short', day:'numeric' })}
            </div>

            <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(2.4rem,4vw,3.8rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.03em', color:tok.text, marginBottom:'1rem', transition:'color 0.3s' }}>
              Hi, I'm<br />
              <span style={{ background:'linear-gradient(135deg,#5eead4 0%,#818cf8 50%,#f472b6 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Arya Mishra</span>
            </h1>

            <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:'1.1rem' }}>
              {['💻 ' + PROFILE.role, '🌱 ' + PROFILE.tag].map(r => (
                <span key={r} style={{ fontSize:'0.77rem', fontWeight:600, padding:'5px 14px', borderRadius:99, background:tok.chipBg, border:`1px solid ${tok.chipBorder}`, color:tok.chipColor, transition:'all 0.3s' }}>{r}</span>
              ))}
            </div>

            <p style={{ fontSize:'0.9rem', color:tok.textMuted, lineHeight:1.75, marginBottom:'1rem', maxWidth:460, transition:'color 0.3s' }}>{PROFILE.bio}</p>

            <div style={{ fontSize:'0.78rem', color:tok.textFaint, marginBottom:'1.8rem', display:'flex', alignItems:'center', gap:7, transition:'color 0.3s' }}>
              <span style={{ fontSize:'1rem' }}>🎓</span><span>{PROFILE.college}</span>
            </div>

            {/* Social buttons */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:10, marginBottom:'1.5rem' }}>
              <SocialBtn href={PROFILE.linkedin} icon="🔗" label="LinkedIn" color="#60a5fa" bg="rgba(96,165,250,0.1)"   tok={tok} />
              <SocialBtn href={PROFILE.github}   icon="🐙" label="GitHub"   color="#e2e8f0" bg="rgba(255,255,255,0.08)" tok={tok} />
              <SocialBtn icon={copied ? '✅' : '📧'} label={copied ? 'Copied!' : 'Copy Email'} color="#5eead4" bg="rgba(94,234,212,0.1)" onClick={copyEmail} tok={tok} />
            </div>

            {/* Skill chips */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
              {SKILLS.map(s => (
                <span key={s} style={{ fontSize:'0.72rem', fontWeight:600, padding:'4px 13px', borderRadius:99, background:tok.chipBg, border:`1px solid ${tok.chipBorder}`, color:tok.chipColor, letterSpacing:'0.03em', transition:'all 0.3s' }}>{s}</span>
              ))}
            </div>
          </div>

          {/* RIGHT — Photo */}
          <div style={{ position:'relative', width:320, height:360, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div style={{ position:'absolute', width:300, height:300, borderRadius:'50%', border:'1px solid rgba(94,234,212,0.12)', animation:'spin 20s linear infinite' }} />
            <div style={{ position:'absolute', width:260, height:260, borderRadius:'50%', border:'1px dashed rgba(129,140,248,0.14)', animation:'spinR 15s linear infinite' }} />
            <div style={{ position:'absolute', width:220, height:220, borderRadius:'50%', border:'1px solid rgba(244,114,182,0.07)' }} />

            <div style={{ position:'relative', width:190, height:190, zIndex:2 }}>
              <img src={profilePic} alt="Arya Mishra" style={{ width:190, height:190, borderRadius:'50%', objectFit:'cover', objectPosition:'top', border:'3px solid rgba(94,234,212,0.4)', boxShadow:'0 0 40px rgba(94,234,212,0.2),0 0 80px rgba(129,140,248,0.1)' }} />
              <div style={{ position:'absolute', inset:-20, borderRadius:'50%', background:'radial-gradient(circle,rgba(94,234,212,0.12) 0%,transparent 70%)', pointerEvents:'none', zIndex:-1 }} />
            </div>

            {/* Floating badges */}
            {[
              { label:'⚛️ React Dev',              top:'5%',   right:'-2%',  bottom:undefined, left:undefined,  delay:'0s'   },
              { label:`🚀 ${projects.length} Projects`, bottom:'12%', left:'-6%',  top:undefined,   right:undefined, delay:'1.5s' },
              { label:'💡 Open Source',             bottom:'38%',right:'-8%', top:undefined,   left:undefined,  delay:'0.8s' },
            ].map(b => (
              <div key={b.label} style={{ position:'absolute', zIndex:3, display:'flex', alignItems:'center', gap:6, background:tok.floatBg, border:`1px solid ${tok.floatBorder}`, borderRadius:12, padding:'7px 13px', fontSize:'0.73rem', fontWeight:600, color:tok.text, backdropFilter:'blur(10px)', animation:'float 4s ease-in-out infinite', whiteSpace:'nowrap', top:b.top, right:b.right, bottom:b.bottom, left:b.left, animationDelay:b.delay, transition:'background 0.3s, color 0.3s' }}>
                {b.label}
              </div>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ display:'flex', background:tok.statsBg, border:`1px solid ${tok.statsBorder}`, borderRadius:18, overflow:'hidden', transition:'all 0.3s' }}>
          {[
            { icon:'🚀', value: projects.length, label:'Projects Built' },
            { icon:'⚛️', value:'1+',             label:'Years in React' },
            { icon:'🌱', value:'Active',          label:'Open Source'   },
            { icon:'🎓', value:'B.Tech',          label:'CS Engineering'},
          ].map((s, i) => (
            <div key={s.label} style={{ flex:1, textAlign:'center', padding:'1.1rem 1rem', display:'flex', flexDirection:'column', alignItems:'center', gap:4, borderRight: i < 3 ? `1px solid ${tok.statsBorder}` : 'none' }}>
              <span style={{ fontSize:'1.3rem' }}>{s.icon}</span>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'1.35rem', fontWeight:800, background:'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{s.value}</div>
              <div style={{ fontSize:'0.65rem', color:tok.textFaint, textTransform:'uppercase', letterSpacing:'0.06em', transition:'color 0.3s' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Projects ── */}
      <section style={{ position:'relative', zIndex:2, maxWidth:1200, margin:'0 auto', padding:'0 2rem 5rem' }}>
        <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
          <div style={{ display:'inline-block', fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'#5eead4', background:'rgba(94,234,212,0.08)', border:'1px solid rgba(94,234,212,0.2)', borderRadius:99, padding:'4px 14px', marginBottom:'0.7rem' }}>My Work</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.5rem,3vw,2.2rem)', fontWeight:800, letterSpacing:'-0.02em', color:tok.text, marginBottom:'0.5rem', transition:'color 0.3s' }}>Featured Projects</h2>
          <p style={{ fontSize:'0.86rem', color:tok.textMuted, transition:'color 0.3s' }}>A collection of interactive React applications I've built</p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:13 }}>
          {projects.map((p, i) => <ProjectCard key={p.path} p={p} index={i} tok={tok} />)}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ position:'relative', zIndex:2, borderTop:`1px solid ${tok.footerBorder}`, padding:'3rem 2rem', transition:'border-color 0.3s' }}>
        <div style={{ maxWidth:560, margin:'0 auto', textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center' }}>
          <img src={profilePic} alt="" style={{ width:52, height:52, borderRadius:'50%', objectFit:'cover', objectPosition:'top', border:'2px solid rgba(94,234,212,0.3)', marginBottom:'0.75rem' }} />
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'1.1rem', fontWeight:800, background:'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:4 }}>Let's Connect</div>
          <div style={{ fontSize:'0.8rem', color:tok.textFaint, marginBottom:'1.3rem', transition:'color 0.3s' }}>Open to opportunities, collaborations & open source contributions</div>
          <div style={{ display:'flex', justifyContent:'center', gap:10, flexWrap:'wrap' }}>
            <SocialBtn href={PROFILE.linkedin}          icon="🔗" label="LinkedIn"     color="#60a5fa" bg="rgba(96,165,250,0.1)"   tok={tok} />
            <SocialBtn href={PROFILE.github}            icon="🐙" label="GitHub"       color="#e2e8f0" bg="rgba(255,255,255,0.08)" tok={tok} />
            <SocialBtn href={`mailto:${PROFILE.email}`} icon="📧" label={PROFILE.email} color="#5eead4" bg="rgba(94,234,212,0.1)"   tok={tok} />
          </div>
          <div style={{ marginTop:'2rem', fontSize:'0.7rem', color:tok.textFaint, transition:'color 0.3s' }}>© 2025 Arya Mishra · Built with React</div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        body { margin:0; }
        @keyframes fadeUp  { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
        @keyframes float   { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        @keyframes spin    { from { transform:rotate(0deg);  } to { transform:rotate(360deg);  } }
        @keyframes spinR   { from { transform:rotate(0deg);  } to { transform:rotate(-360deg); } }
        @keyframes pulse   { 0%,100% { box-shadow:0 0 0 0 rgba(94,234,212,0.5); } 50% { box-shadow:0 0 0 7px rgba(94,234,212,0); } }
        @keyframes auroraM1 { from { transform:translate(0,0) scale(1); } to { transform:translate(4%,6%) scale(1.1); } }
        @keyframes auroraM2 { from { transform:translate(0,0); } to { transform:translate(-3%,-5%); } }
        @keyframes auroraM3 { from { transform:translate(0,0); } to { transform:translate(5%,-4%); } }
        ::-webkit-scrollbar       { width:5px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:${tok.scrollThumb}; border-radius:99px; }
      `}</style>
    </div>
  );
}