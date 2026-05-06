import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';
import Customers from './pages/Customers';
import Cars from './pages/Cars';
import Reservations from './pages/Reservations';
import Payments from './pages/Payments';
import Invoices from './pages/Invoices';

const API = 'http://localhost:5000/api';

function Login({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ Email:'', Password:'', Name:'', Phone:'', License_Number:'' });
  const [error, setError] = useState('');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [stage, setStage] = useState('waiting');

  useEffect(() => {
    const entranceSound = new Audio('/enginerev.mp3');
    entranceSound.volume = 0.5;
    
    const startSequence = async () => {
      try { await entranceSound.play(); } catch(e) {}
      setTimeout(() => setStage('entering'), 1000);
      setTimeout(() => setStage('idle'), 2500);
    };
    startSequence();

    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.pageX) / 50;
      const y = (window.innerHeight / 2 - e.pageY) / 50;
      setParallax({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handle = async (e) => {
    e.preventDefault(); setError('');
    try {
      const url = mode === 'login' ? `${API}/auth/login` : `${API}/auth/register`;
      const res = await axios.post(url, form);
      if (res.data.success) {
        const exitSound = new Audio('/enginerev.mp3');
        exitSound.volume = 0.6;
        try { await exitSound.play(); } catch(e) {}
        
        setTimeout(() => setStage('exiting'), 1000);
        setTimeout(() => onLogin(res.data.data), 2000);
      }
    } catch (err) { setError(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div className={`login-screen stage-${stage}`}>
      <div className="mechanic-bg" style={{ transform: `translate(${parallax.x}px, ${parallax.y}px) scale(1.1)` }}>
        <div className="shop-sign">SANWARIYA RENTALS WORKSHOP</div>
        <div className="gear gear-1">⚙️</div>
        <div className="gear gear-2">⚙️</div>
        <div className="gear gear-3">🔧</div>
        <div className="gear gear-4">⚙️</div>
        <div className="sparks">
          {[...Array(10)].map((_, i) => <div key={i} className="spark" />)}
        </div>
      </div>

      <div className={`login-animation top-animation stage-${stage}`}>
        <div className="highway"></div>
        <div className="city"></div>
        
        <div className="car">
            <img src="https://www.aartiinformatics.com/wp-content/uploads/2014/09/new-sports-car.png" alt="car" />
            <div className="smoke-container">
              <div className="smoke-particle"></div>
              <div className="smoke-particle"></div>
              <div className="smoke-particle"></div>
            </div>
        </div>
        <div className="wheel">
            <img src="https://pngimg.com/uploads/car_wheel/car_wheel_PNG23306.png" className="back-wheel" alt="wheel" />
            <img src="https://pngimg.com/uploads/car_wheel/car_wheel_PNG23306.png" className="front-wheel" alt="wheel" />
        </div>
      </div>

      <div className="login-box">
        <h1>SANWARIYA RENTALS</h1>
        <p className="subtitle">Premium Car Rental Services</p>
        <div className="tab-switch">
          <button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>Admin</button>
          <button className={mode==='register'?'active':''} onClick={()=>setMode('register')}>Customer</button>
        </div>
        <form onSubmit={handle}>
          {mode==='register' && <>
            <input type="text" placeholder="Full Name" value={form.Name} onChange={e=>setForm(p=>({...p,Name:e.target.value}))} required />
            <input type="tel" placeholder="Phone Number" value={form.Phone} onChange={e=>setForm(p=>({...p,Phone:e.target.value}))} />
            <input type="text" placeholder="Driving License Number" value={form.License_Number} onChange={e=>setForm(p=>({...p,License_Number:e.target.value}))} />
          </>}
          <input type="email" placeholder="Email Address" value={form.Email} onChange={e=>setForm(p=>({...p,Email:e.target.value}))} required />
          <input type="password" placeholder="Password" value={form.Password} onChange={e=>setForm(p=>({...p,Password:e.target.value}))} required />
          <button type="submit" className="login-btn">{mode==='login'?'🔑 IGNITION START':'🏁 JOIN THE GARAGE'}</button>
        </form>
        {error && <p className="error-msg">{error}</p>}
        <div className="demo-info">
          <strong>Admin:</strong> Tushar@garage.com / Admin123<br/>
          <strong>Customer:</strong> kartik.sharma@email.com / password123
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [connected, setConnected] = useState(false);
  const navigate = useNavigate();
  const isAdmin = user.Role === 'admin';

  const check = useCallback(async () => {
    try { await axios.get(`${API}/health`); setConnected(true); } catch { setConnected(false); }
  }, []);
  useEffect(() => { check(); const i = setInterval(check, 30000); return ()=>clearInterval(i); }, [check]);

  const adminLinks = [
    { to:'/customers', icon:'👥', label:'Customers' },
    { to:'/fleet', icon:'🏎️', label:'Fleet Garage' },
    { to:'/reservations', icon:'📋', label:'Reservations' },
    { to:'/payments', icon:'💰', label:'Payments' },
    { to:'/invoices', icon:'📄', label:'Invoices' },
  ];
  const custLinks = [
    { to:'/fleet', icon:'🏎️', label:'Browse Cars' },
    { to:'/reservations', icon:'📋', label:'My Rentals' },
    { to:'/payments', icon:'💰', label:'My Payments' },
  ];
  const links = isAdmin ? adminLinks : custLinks;

  return (
    <div className="app-container">
      <div className="sidebar">
        <div className="sidebar-header"><h1>SANWARIYA RENTALS</h1><p>Rental Management</p></div>
        <div className="sidebar-role">
          <div className="avatar">{user.Name?.[0]||'?'}</div>
          <div className="role-info">
            <div className="role-name">{user.Name}</div>
            <div className="role-tag">{isAdmin?'🔧 Admin':'🏁 Driver'}</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className={({isActive})=>isActive?'active':''}>
              <span className="nav-icon">{l.icon}</span> {l.label}
            </NavLink>
          ))}
        </nav>
        <button className="logout-btn" onClick={()=>{onLogout();navigate('/');}}>🚪 Logout</button>
      </div>
      <div className="main-content">
        <div className="header">
          <h2 id="page-title">SANWARIYA RENTALS MANAGEMENT</h2>
          <span className={`status-indicator ${connected?'connected':''}`}>{connected?'● Engine Running':'● Starting...'}</span>
        </div>
        <div className="tab-content">
          <Routes>
            <Route path="/customers" element={isAdmin ? <Customers apiBaseUrl={API}/> : <Navigate to="/fleet"/>} />
            <Route path="/fleet" element={<Cars apiBaseUrl={API} isAdmin={isAdmin} user={user}/>} />
            <Route path="/reservations" element={<Reservations apiBaseUrl={API} isAdmin={isAdmin} user={user}/>} />
            <Route path="/payments" element={<Payments apiBaseUrl={API} isAdmin={isAdmin} user={user}/>} />
            <Route path="/invoices" element={isAdmin ? <Invoices apiBaseUrl={API}/> : <Navigate to="/fleet"/>} />
            <Route path="*" element={<Navigate to={isAdmin?'/customers':'/fleet'}/>} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function Intro({ onFinish }) {
  const [started, setStarted] = useState(false);
  const [showText, setShowText] = useState(false);
  const [fade, setFade] = useState(false);

  const start = () => {
    setStarted(true);
    const sound = new Audio('/porsche.mp3');
    sound.volume = 0.7;
    try { sound.play(); } catch(e) {}

    setTimeout(() => setShowText(true), 1000);
    setTimeout(() => setShowText(false), 6000);
    setTimeout(() => setFade(true), 7000);
    setTimeout(() => onFinish(), 8000);
  };

  if (!started) {
    return (
      <div className="intro-overlay">
        <button className="start-btn" onClick={start}>
          <span className="btn-glow"></span>
          IGNITE ENGINE
        </button>
      </div>
    );
  }

  return (
    <div className={`intro-overlay ${fade ? 'fade-out' : ''}`}>
      <img src="/Initial.gif" alt="intro" className="intro-gif" />
      {showText && (
        <div className="intro-text-container">
          <h1 className="daft-punk-text">The Best Rentals In Town!</h1>
        </div>
      )}
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) return <Intro onFinish={() => setShowIntro(false)} />;

  return (
    <BrowserRouter>
      {!user
        ? <Login onLogin={setUser} />
        : <Dashboard user={user} onLogout={()=>setUser(null)} />
      }
    </BrowserRouter>
  );
}

export default App;
