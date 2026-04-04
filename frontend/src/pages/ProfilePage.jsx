import { User, MapPin, Truck, Clock, Phone, Shield, LogOut, ChevronRight } from 'lucide-react';
import { mockClaims } from '../mockData.js';

export default function ProfilePage({ user, onLogout }) {
  const totalPaid = mockClaims.reduce((s, c) => s + c.amount, 0) + 180;

  return (
    <div className="screen fade-in">
      <div className="page-header">
        <h1 className="page-title">My <span className="gradient-text">Profile</span></h1>
      </div>

      {/* Avatar Card */}
      <div className="card" style={{ marginBottom: 14, textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: 24, background: 'var(--accent-glow)', border: '2px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 26, fontWeight: 800, color: 'var(--accent)' }}>
          {user.avatar || user.name?.slice(0, 2).toUpperCase() || 'RK'}
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>{user.name || 'Ravi Kumar'}</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 4 }}>
          <span className="badge badge-green"><Shield size={11} /> Verified Partner</span>
        </div>
      </div>

      {/* Details */}
      <div className="card" style={{ marginBottom: 14 }}>
        <p className="section-title">Account Details</p>
        {[
          { icon: <Phone size={15} />, label: 'Phone', value: user.phone || '+91 98765 43210' },
          { icon: <MapPin size={15} />, label: 'City', value: user.city || 'Hyderabad' },
          { icon: <Truck size={15} />, label: 'Vehicle', value: user.vehicle || 'Bicycle' },
          { icon: <Clock size={15} />, label: 'Daily Hours', value: `${user.hours || 8} hours/day` },
        ].map((item, i, arr) => (
          <div key={i}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-secondary)' }}>
                {item.icon}
                <span style={{ fontSize: 14 }}>{item.label}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{item.value}</span>
            </div>
            {i < arr.length - 1 && <div className="divider" style={{ margin: 0 }} />}
          </div>
        ))}
      </div>

      {/* Insurance Stats */}
      <div className="card" style={{ marginBottom: 14 }}>
        <p className="section-title">Insurance Summary</p>
        <div className="metric-row">
          <div className="metric-card">
            <div className="metric-value" style={{ color: 'var(--green)' }}>₹{totalPaid}</div>
            <div className="metric-label">Total Paid Out</div>
          </div>
          <div className="metric-card">
            <div className="metric-value" style={{ color: 'var(--accent)' }}>{mockClaims.length + 1}</div>
            <div className="metric-label">Claims</div>
          </div>
        </div>
      </div>

      {/* Settings Menu */}
      <div className="card" style={{ marginBottom: 14 }}>
        {['Notification Settings', 'Payment Methods', 'Help & Support', 'Privacy Policy'].map((item, i) => (
          <div key={i}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', cursor: 'pointer' }} onClick={() => {}}>
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{item}</span>
              <ChevronRight size={16} color="var(--text-muted)" />
            </div>
            {i < 3 && <div className="divider" style={{ margin: 0 }} />}
          </div>
        ))}
      </div>

      <button id="logout-btn" className="btn btn-secondary" onClick={onLogout} style={{ color: 'var(--red)', borderColor: 'var(--red)' }}>
        <LogOut size={16} /> Sign Out
      </button>
    </div>
  );
}
