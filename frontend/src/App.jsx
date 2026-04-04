import { useState, useEffect } from 'react';
import { LayoutDashboard, Shield, Activity, FileText, User } from 'lucide-react';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import PlanPage from './pages/PlanPage.jsx';
import MonitorPage from './pages/MonitorPage.jsx';
import ClaimsPage from './pages/ClaimsPage.jsx';
import HistoryPage from './pages/HistoryPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import { mockUser, mockPolicy, mockWeather, calculateRiskScore, computePremium } from './mockData.js';

const NAV = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'plan', label: 'Plan', icon: Shield },
  { id: 'monitor', label: 'Monitor', icon: Activity },
  { id: 'claims', label: 'Claims', icon: FileText },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState(mockUser);
  const [tab, setTab] = useState('dashboard');
  const [weather, setWeather] = useState(mockWeather);
  const [newClaim, setNewClaim] = useState(null);

  // Auto-login if JWT token exists in localStorage
  useEffect(() => {
    const token = localStorage.getItem('is_token');
    const stored = localStorage.getItem('is_user');
    if (token && stored) {
      try {
        const parsedUser = JSON.parse(stored);
        setUser({ ...mockUser, ...parsedUser });
        setAuthed(true);
      } catch {}
    }
  }, []);

  const riskScore = calculateRiskScore(weather);
  const premium = computePremium(riskScore);
  const policy = { ...mockPolicy, riskScore, weeklyPremium: premium };

  const handleLogin = (userData) => {
    setUser(userData);
    setAuthed(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('is_token');
    localStorage.removeItem('is_user');
    setAuthed(false);
    setUser(mockUser);
    setTab('dashboard');
    setNewClaim(null);
    setWeather(mockWeather);
  };

  const handleWeatherChange = (newWeather) => {
    setWeather(newWeather);
  };

  const handleTriggerClaim = (currentWeather, triggers) => {
    if (triggers.length === 0) return;
    const topTrigger = triggers[0];
    const claim = {
      id: `CLM-NEW-${Date.now()}`,
      reason: `${topTrigger.label} (${topTrigger.value}${topTrigger.unit})`,
      amount: Math.round(150 + Math.random() * 150),
      timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      status: 'Pending',
    };
    setNewClaim(claim);
    setTimeout(() => setTab('claims'), 800);
  };

  if (!authed) return <div className="app-shell"><AuthPage onLogin={handleLogin} /></div>;

  const renderPage = () => {
    switch (tab) {
      case 'dashboard': return <Dashboard user={user} policy={policy} weather={weather} onNavigate={setTab} />;
      case 'plan': return <PlanPage policy={policy} weather={weather} />;
      case 'monitor': return <MonitorPage weather={weather} onWeatherChange={handleWeatherChange} onTriggerClaim={handleTriggerClaim} />;
      case 'claims': return <ClaimsPage newClaim={newClaim} />;
      case 'history': return <HistoryPage />;
      case 'profile': return <ProfilePage user={user} onLogout={handleLogout} />;
      default: return <Dashboard user={user} policy={policy} weather={weather} onNavigate={setTab} />;
    }
  };

  return (
    <div className="app-shell">
      {renderPage()}
      <nav className="bottom-nav">
        {NAV.map(item => {
          const Icon = item.icon;
          const isActive = tab === item.id;
          return (
            <button key={item.id} id={`nav-${item.id}`} className={`nav-btn ${isActive ? 'active' : ''}`} onClick={() => setTab(item.id)}>
              <Icon size={22} strokeWidth={isActive ? 2.2 : 1.8} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
