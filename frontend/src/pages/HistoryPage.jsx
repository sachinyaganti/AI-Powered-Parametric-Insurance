import { BarChart2, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { mockClaims } from '../mockData.js';

const DISRUPTION_LOG = [
  { date: 'Mar 12', event: 'Heavy Rain', value: '58mm', impact: '-₹250 earnings', claim: '₹180 paid' },
  { date: 'Mar 08', event: 'Heatwave', value: '43°C', impact: '-₹200 earnings', claim: '₹150 paid' },
  { date: 'Mar 01', event: 'High AQI', value: '310 AQI', impact: '-₹280 earnings', claim: '₹200 paid' },
  { date: 'Feb 22', event: 'Heavy Rain', value: '72mm', impact: '-₹300 earnings', claim: '₹180 paid' },
];

const ICON_MAP = { 'Heavy Rain': '🌧️', 'Heatwave': '🔥', 'High AQI': '🌫️' };

export default function HistoryPage() {
  const totalPaid = mockClaims.reduce((s, c) => s + c.amount, 0) + 180;
  const totalClaims = mockClaims.length + 1;

  return (
    <div className="screen fade-in">
      <div className="page-header">
        <h1 className="page-title">History & <span className="gradient-text">Analytics</span></h1>
        <p>Your income protection over time</p>
      </div>

      {/* Summary Cards */}
      <div className="metric-row" style={{ marginBottom: 12 }}>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--green)' }}>₹{totalPaid}</div>
          <div className="metric-label">Total Protected</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--accent)' }}>{totalClaims}</div>
          <div className="metric-label">Claims Filed</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--yellow)', fontSize: 16 }}>100%</div>
          <div className="metric-label">Success Rate</div>
        </div>
      </div>

      {/* Bar Chart (visual mock) */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <BarChart2 size={16} color="var(--accent)" />
          <p className="section-title" style={{ marginBottom: 0 }}>Monthly Payout (₹)</p>
        </div>
        {[
          { month: 'Jan', amount: 330 },
          { month: 'Feb', amount: 480 },
          { month: 'Mar', amount: totalPaid },
        ].map((d, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{d.month} 2026</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>₹{d.amount}</span>
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-bar" style={{ width: `${Math.round((d.amount / 800) * 100)}%`, background: `linear-gradient(90deg, var(--accent), var(--green))` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Disruption Log */}
      <p className="section-title">Disruption Log</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {DISRUPTION_LOG.map((d, i) => (
          <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontSize: 22 }}>{ICON_MAP[d.event] || '⚠️'}</span>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 14 }}>{d.event}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>{d.date} · {d.value}</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--red)', fontSize: 12 }}>{d.impact}</p>
                <p style={{ color: 'var(--green)', fontSize: 13, fontWeight: 600 }}>{d.claim}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Insight */}
      <div className="card" style={{ marginTop: 16, background: 'var(--accent-glow)', border: '1px solid rgba(79,142,247,0.2)' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <TrendingUp size={18} color="var(--accent)" style={{ flexShrink: 0 }} />
          <div>
            <p style={{ fontWeight: 600, fontSize: 13 }}>AI Insight</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 12, lineHeight: 1.5, marginTop: 4 }}>
              You've been impacted by 4 weather disruptions this month. March historically sees 40% more rain events in Hyderabad. Consider upgrading to the Premium plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
