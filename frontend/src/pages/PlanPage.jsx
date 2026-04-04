import { useState } from 'react';
import { Shield, Info, CheckCircle, Zap } from 'lucide-react';
import { computePremium, calculateRiskScore } from '../mockData.js';

const PLAN_FEATURES = [
  'Auto-claim on rain > 50mm',
  'Auto-claim on heatwave > 42°C',
  'Auto-claim on AQI > 300',
  'Instant digital payout',
  'Fraud-protected claims',
  'No paperwork required',
];

export default function PlanPage({ policy, weather, onActivate }) {
  const riskScore = calculateRiskScore(weather);
  const premium = computePremium(riskScore);
  const [loading, setLoading] = useState(false);
  const [activated, setActivated] = useState(policy.active);

  const handleActivate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setActivated(true);
      onActivate && onActivate();
    }, 1500);
  };

  return (
    <div className="screen fade-in">
      <div className="page-header">
        <h1 className="page-title">Insurance <span className="gradient-text">Plan</span></h1>
        <p>Weekly protection tailored to your risk</p>
      </div>

      {/* Premium Calculation Card */}
      <div className="card" style={{ marginBottom: 14, background: 'linear-gradient(135deg, #15213a, #1a2a48)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Info size={16} color="var(--accent)" />
          <span className="section-title" style={{ marginBottom: 0 }}>Premium Calculation</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--bg-card)', borderRadius: 10 }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Base Premium</span>
            <span style={{ fontWeight: 700 }}>₹50/week</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--bg-card)', borderRadius: 10 }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Risk Score</span>
            <span style={{ fontWeight: 700, color: riskScore > 0.6 ? 'var(--red)' : riskScore > 0.35 ? 'var(--yellow)' : 'var(--green)' }}>{riskScore.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--bg-card)', borderRadius: 10 }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Risk Factor</span>
            <span style={{ fontWeight: 700 }}>× ₹40</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)', padding: '0 4px' }}>
            <Info size={12} />
            Formula: ₹50 + ({riskScore.toFixed(2)} × ₹40)
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: 'var(--accent-glow)', borderRadius: 12, border: '1px solid rgba(79,142,247,0.3)' }}>
            <span style={{ fontWeight: 600 }}>Total Weekly Premium</span>
            <span style={{ fontSize: 26, fontWeight: 800, color: 'var(--accent)' }}>₹{premium}</span>
          </div>
        </div>
      </div>

      {/* Coverage Details */}
      <div className="card" style={{ marginBottom: 14 }}>
        <p className="section-title">Coverage Details</p>
        <div className="metric-row">
          <div className="metric-card">
            <div className="metric-value" style={{ color: 'var(--accent)' }}>₹500</div>
            <div className="metric-label">Per Claim</div>
          </div>
          <div className="metric-card">
            <div className="metric-value" style={{ color: 'var(--green)' }}>3</div>
            <div className="metric-label">Max Claims/Week</div>
          </div>
          <div className="metric-card">
            <div className="metric-value" style={{ fontSize: 16, color: 'var(--yellow)' }}>Instant</div>
            <div className="metric-label">Payout</div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="card" style={{ marginBottom: 18 }}>
        <p className="section-title">What's Covered</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {PLAN_FEATURES.map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle size={16} color="var(--green)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {activated ? (
        <div className="alert-banner alert-green">
          <Shield size={18} />
          <div>
            <div className="alert-text">Plan is Active!</div>
            <div className="alert-sub">You're protected until March 25, 2026</div>
          </div>
        </div>
      ) : (
        <button id="activate-plan-btn" className="btn btn-primary" onClick={handleActivate} disabled={loading}>
          {loading ? <><span className="spinner" /> Processing...</> : <><Zap size={18} /> Activate Plan — ₹{premium}/week</>}
        </button>
      )}
    </div>
  );
}
