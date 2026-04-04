import { Shield, AlertTriangle, CheckCircle, TrendingUp, Zap, ChevronRight, Bell, MapPin } from 'lucide-react';
import { getRiskLevel, getActiveTriggers } from '../mockData.js';

export default function Dashboard({ user, policy, weather, onNavigate }) {
  const riskScore = policy.riskScore;
  const { level, color, badge } = getRiskLevel(riskScore);
  const triggers = getActiveTriggers(weather);
  const earnings = [180, 150, 200];
  const totalProtected = earnings.reduce((a, b) => a + b, 0);

  return (
    <div className="screen fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Good evening 👋</p>
          <h1 className="page-title">{user.name?.split(' ')[0] || 'Ravi'}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <MapPin size={12} color="var(--text-muted)" />
            <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{user.city}</span>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 46, height: 46, borderRadius: 16, background: 'var(--accent-glow)', border: '1.5px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 17, color: 'var(--accent)' }}>
            {user.avatar || (user.name?.slice(0, 2).toUpperCase()) || 'RK'}
          </div>
          {triggers.length > 0 && <span style={{ position: 'absolute', top: -3, right: -3, width: 10, height: 10, background: 'var(--red)', borderRadius: '50%', border: '2px solid var(--bg-primary)' }} />}
        </div>
      </div>

      {/* Active Alerts */}
      {triggers.length > 0 ? (
        <div style={{ marginBottom: 16 }}>
          {triggers.map((t, i) => (
            <div key={i} className="alert-banner alert-red">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div className="alert-text">{t.icon} {t.label} Detected!</div>
                <div className="alert-sub">Current: {t.value}{t.unit} — Threshold: {t.threshold}{t.unit}. Claim may be triggered automatically.</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="alert-banner alert-green" style={{ marginBottom: 16 }}>
          <CheckCircle size={18} style={{ flexShrink: 0 }} />
          <div>
            <div className="alert-text">All Clear — Safe to work!</div>
            <div className="alert-sub">No disruptions detected in {user.city}</div>
          </div>
        </div>
      )}

      {/* Policy Status Card */}
      <div className="card" style={{ marginBottom: 12, background: 'linear-gradient(135deg, #1a2236 0%, #1e2944 100%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p className="section-title" style={{ marginBottom: 6 }}>Insurance Status</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Shield size={22} color={policy.active ? 'var(--green)' : 'var(--red)'} />
              <span style={{ fontSize: 22, fontWeight: 800, color: policy.active ? 'var(--green)' : 'var(--red)' }}>
                {policy.active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 4 }}>Expires: {policy.expiryDate}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>Coverage</p>
            <p style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)' }}>₹{policy.coverage}</p>
            <p style={{ color: 'var(--text-muted)', fontSize: 11 }}>per claim</p>
          </div>
        </div>
        <div className="divider" />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>Weekly Premium</p>
            <p style={{ fontSize: 18, fontWeight: 700 }}>₹{policy.weeklyPremium}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>Valid Till</p>
            <p style={{ fontSize: 18, fontWeight: 700 }}>Mar 25</p>
          </div>
        </div>
      </div>

      {/* Risk Score + Metrics */}
      <div className="metric-row" style={{ marginBottom: 12 }}>
        <div className="metric-card" style={{ borderColor: `${color}40` }}>
          <div className="metric-value" style={{ color }}>{riskScore.toFixed(2)}</div>
          <div className="metric-label">Risk Score</div>
          <span className={`badge ${badge}`} style={{ marginTop: 6, fontSize: 10 }}>{level}</span>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--yellow)' }}>{weather.temperature}°C</div>
          <div className="metric-label">Temperature</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: weather.aqi > 200 ? 'var(--red)' : 'var(--green)' }}>{weather.aqi}</div>
          <div className="metric-label">AQI</div>
        </div>
      </div>

      {/* Income Protected */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={16} color="var(--accent)" />
            <span style={{ fontWeight: 600, fontSize: 15 }}>Income Protected</span>
          </div>
          <button className="btn btn-secondary" onClick={() => onNavigate('history')} style={{ width: 'auto', padding: '6px 12px', fontSize: 12 }}>
            View All <ChevronRight size={14} />
          </button>
        </div>
        <div style={{ background: 'var(--accent-glow)', borderRadius: 12, padding: '16px', textAlign: 'center', marginBottom: 14 }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Total Earnings Protected</p>
          <p style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent)' }}>₹{totalProtected}</p>
          <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>across 3 claims this month</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button id="dash-monitor-btn" className="btn btn-secondary" onClick={() => onNavigate('monitor')} style={{ fontSize: 13 }}>
            <Zap size={14} /> Live Monitor
          </button>
          <button id="dash-claim-btn" className="btn btn-primary" onClick={() => onNavigate('claims')} style={{ fontSize: 13 }}>
            <Bell size={14} /> Claims
          </button>
        </div>
      </div>
    </div>
  );
}
