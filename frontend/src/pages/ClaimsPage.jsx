import { useState } from 'react';
import { Zap, CheckCircle, Clock, Shield, AlertTriangle, ChevronRight } from 'lucide-react';
import { mockClaims } from '../mockData.js';

const STATUS_COLOR = { Paid: 'green', Pending: 'yellow', Rejected: 'red' };

export default function ClaimsPage({ newClaim }) {
  const [claims, setClaims] = useState(newClaim ? [newClaim, ...mockClaims] : mockClaims);
  const [payoutLoading, setPayoutLoading] = useState(null);
  const [paidIds, setPaidIds] = useState({});

  const handlePayout = (id) => {
    setPayoutLoading(id);
    setTimeout(() => {
      setPayoutLoading(null);
      setPaidIds(p => ({ ...p, [id]: true }));
    }, 1500);
  };

  return (
    <div className="screen fade-in">
      <div className="page-header">
        <h1 className="page-title">Claims & <span className="gradient-text">Payouts</span></h1>
        <p>Auto-generated claims from triggered events</p>
      </div>

      {/* Stats */}
      <div className="metric-row" style={{ marginBottom: 16 }}>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--accent)' }}>{claims.length}</div>
          <div className="metric-label">Total Claims</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--green)' }}>
            ₹{claims.filter(c => c.status === 'Paid').reduce((s, c) => s + c.amount, 0)}
          </div>
          <div className="metric-label">Paid Out</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--green)', fontSize: 14 }}>Instant</div>
          <div className="metric-label">Avg. Time</div>
        </div>
      </div>

      {/* Claims List */}
      <p className="section-title">Recent Claims</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {claims.map((claim, i) => {
          const statusKey = STATUS_COLOR[claim.status] || 'blue';
          const isPaid = claim.status === 'Paid' || paidIds[claim.id];
          const isPending = !isPaid && claim.status !== 'Rejected';
          return (
            <div key={claim.id || i} className="card fade-in" style={{ borderLeft: `3px solid var(--${statusKey})` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <AlertTriangle size={15} color="var(--orange)" />
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{claim.reason}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                    <Clock size={11} color="var(--text-muted)" />
                    <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{claim.timestamp}</span>
                  </div>
                </div>
                <span className={`badge badge-${statusKey}`}>{isPaid ? 'Paid' : claim.status}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: 11 }}>Payout Amount</p>
                  <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--green)' }}>₹{claim.amount}</p>
                </div>
                {isPaid ? (
                  <div style={{ display: 'flex', align: 'center', gap: 6, color: 'var(--green)', fontSize: 13, fontWeight: 600 }}>
                    <CheckCircle size={16} /> Transferred
                  </div>
                ) : isPending ? (
                  <button id={`payout-btn-${claim.id}`} className="btn btn-success" onClick={() => handlePayout(claim.id)} disabled={payoutLoading === claim.id}
                    style={{ width: 'auto', padding: '8px 16px', fontSize: 13 }}>
                    {payoutLoading === claim.id ? <span className="spinner" /> : <><Zap size={14} /> Payout</>}
                  </button>
                ) : null}
              </div>
              {isPaid && (
                <div style={{ marginTop: 10, padding: '8px 12px', background: 'var(--green-bg)', borderRadius: 8, fontSize: 12, color: 'var(--green)' }}>
                  ✅ ₹{claim.amount} transferred via Razorpay to your linked account
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Fraud Note */}
      <div className="card" style={{ marginTop: 16, borderColor: 'var(--border)' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Shield size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>Fraud Protection Active</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 12, lineHeight: 1.5 }}>
              All claims are verified by our AI fraud detection engine — checking GPS location, claim frequency, and data integrity before approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
