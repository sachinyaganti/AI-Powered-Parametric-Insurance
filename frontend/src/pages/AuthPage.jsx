import { useState, useEffect } from 'react';
import { Shield, Phone, User, MapPin, Truck, Clock, AlertCircle, CheckCircle, Lock } from 'lucide-react';
import { sendOtp, verifyOtp, registerProfile } from '../api.js';

const MODE = { LOGIN: 'login', SIGNUP: 'signup' };
const STEP = { PHONE: 'phone', OTP: 'otp', PROFILE: 'profile' };

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState(MODE.LOGIN);
  const [step, setStep] = useState(STEP.PHONE);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [profile, setProfile] = useState({ name: '', city: 'Hyderabad', vehicleType: 'Scooter', dailyHours: '8' });

  // Countdown timer for OTP resend
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const resetToPhone = () => {
    setStep(STEP.PHONE);
    setOtp(['', '', '', '', '', '']);
    setError('');
  };

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    if (phone.length < 10) { setError('Enter a valid 10-digit phone number'); return; }
    setError('');
    setLoading(true);
    try {
      const res = await sendOtp(phone);
      setIsExistingUser(res.data.isExistingUser);
      // Auto-switch to login if existing user regardless of tab chosen
      setStep(STEP.OTP);
      setCountdown(30);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to send OTP. Check connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (val, idx) => {
    const digits = val.replace(/\D/g, '');
    const next = [...otp];
    next[idx] = digits.slice(-1);
    setOtp(next);
    if (digits && idx < 5) document.getElementById(`otp-${idx + 1}`)?.focus();
  };

  const handleOtpKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0)
      document.getElementById(`otp-${idx - 1}`)?.focus();
  };

  const handleOtpSubmit = async () => {
    const full = otp.join('');
    if (full.length < 6) { setError('Enter the complete 6-digit OTP'); return; }
    setError('');
    setLoading(true);
    try {
      const res = await verifyOtp(phone, full);
      const { token, isNewUser, user } = res.data;
      localStorage.setItem('is_token', token);
      localStorage.setItem('is_user', JSON.stringify(user));

      if (isNewUser && mode === MODE.SIGNUP) {
        // New user in signup mode → go to profile step
        setStep(STEP.PROFILE);
      } else {
        // Existing user OR login mode → straight to dashboard
        onLogin(user);
      }
    } catch (err) {
      setError(err?.response?.data?.error || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!profile.name.trim()) { setError('Please enter your name'); return; }
    setError('');
    setLoading(true);
    try {
      const res = await registerProfile(
        profile.name, profile.city, profile.vehicleType, parseInt(profile.dailyHours)
      );
      localStorage.setItem('is_user', JSON.stringify(res.data.user));
      onLogin(res.data.user);
    } catch (err) {
      setError(err?.response?.data?.error || 'Registration failed. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '24px 18px',
      background: 'var(--bg-primary)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow effects */}
      <div style={{
        position: 'absolute', top: '-60px', left: '-60px',
        width: '220px', height: '220px',
        background: 'radial-gradient(circle, rgba(79,142,247,0.18) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', right: '-40px',
        width: '280px', height: '280px',
        background: 'radial-gradient(circle, rgba(167,139,250,0.14) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      {/* Logo */}
      <div className="fade-in" style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{
          width: 72, height: 72,
          background: 'linear-gradient(135deg, rgba(79,142,247,0.22), rgba(167,139,250,0.18))',
          borderRadius: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 16px',
          border: '1.5px solid rgba(79,142,247,0.4)',
          boxShadow: '0 8px 32px rgba(79,142,247,0.25)',
        }}>
          <Shield size={34} color="var(--accent)" />
        </div>
        <h1 className="page-title" style={{ fontSize: 26, marginBottom: 6 }}>
          Income <span className="gradient-text">Shield</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
          AI-powered income protection for gig workers
        </p>
      </div>

      {/* Login / Sign Up Tabs — only shown on phone step */}
      {step === STEP.PHONE && (
        <div style={{
          display: 'flex',
          background: 'var(--bg-secondary)',
          borderRadius: 14,
          padding: 4,
          marginBottom: 24,
          border: '1px solid var(--border)',
        }}>
          {[
            { id: MODE.LOGIN, label: '🔑 Login', icon: Lock },
            { id: MODE.SIGNUP, label: '✨ Sign Up', icon: User },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => { setMode(id); setError(''); }}
              style={{
                flex: 1,
                padding: '11px 0',
                border: 'none',
                borderRadius: 11,
                background: mode === id
                  ? 'linear-gradient(135deg, var(--accent), #6d8fff)'
                  : 'transparent',
                color: mode === id ? '#fff' : 'var(--text-muted)',
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.25s',
                boxShadow: mode === id ? '0 4px 16px rgba(79,142,247,0.35)' : 'none',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div className="alert-banner alert-red" style={{ marginBottom: 16 }}>
          <AlertCircle size={16} />
          <div>
            <div className="alert-text">{error}</div>
          </div>
        </div>
      )}

      {/* ── STEP: PHONE ── */}
      {step === STEP.PHONE && (
        <form onSubmit={handlePhoneSubmit} className="fade-in">
          <div className="card" style={{ borderColor: 'rgba(79,142,247,0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'var(--accent-glow)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Phone size={17} color="var(--accent)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>
                  {mode === MODE.LOGIN ? 'Welcome back!' : 'Create your account'}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  {mode === MODE.LOGIN ? 'Login with your phone number' : 'Join 10,000+ gig workers'}
                </div>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Mobile Number</label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--text-secondary)', fontSize: 15, fontWeight: 600,
                }}>+91</span>
                <input
                  id="phone-input"
                  className="input-field"
                  type="tel"
                  placeholder="9876543210"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                  maxLength={10}
                  style={{ paddingLeft: 52 }}
                  autoFocus
                />
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: 12, marginBottom: 20 }}>
              We'll send a 6-digit OTP to verify your number via SMS.
            </p>

            <button id="send-otp-btn" type="submit" className="btn btn-primary" disabled={loading || phone.length < 10}>
              {loading ? <span className="spinner" /> : `Send OTP →`}
            </button>
          </div>
        </form>
      )}

      {/* ── STEP: OTP ── */}
      {step === STEP.OTP && (
        <div className="card fade-in" style={{ borderColor: 'rgba(79,142,247,0.25)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--accent-glow)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Shield size={17} color="var(--accent)" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Verify OTP</div>
              <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                Sent to +91 {phone}
              </div>
            </div>
          </div>

          <div style={{
            background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)',
            borderRadius: 10, padding: '10px 14px', marginBottom: 4, fontSize: 12,
            color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <CheckCircle size={14} />
            OTP sent! Check your console (dev mode) or SMS.
          </div>

          {/* 6-digit OTP boxes */}
          <div className="otp-wrap" style={{ gap: 8 }}>
            {otp.map((v, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                className="otp-box"
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={v}
                onChange={e => handleOtpChange(e.target.value, i)}
                onKeyDown={e => handleOtpKeyDown(e, i)}
                style={{ width: 44, height: 52, fontSize: 20 }}
              />
            ))}
          </div>

          <button
            id="verify-otp-btn"
            className="btn btn-primary"
            onClick={handleOtpSubmit}
            disabled={loading || otp.join('').length < 6}
            style={{ marginBottom: 10 }}
          >
            {loading ? <span className="spinner" /> : 'Verify & Continue →'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button className="btn btn-secondary" style={{ flex: 1, marginRight: 8, padding: '11px' }}
              onClick={resetToPhone}>
              ← Back
            </button>
            <button
              className="btn btn-secondary"
              style={{ flex: 1, padding: '11px' }}
              disabled={countdown > 0 || loading}
              onClick={handlePhoneSubmit}
            >
              {countdown > 0 ? `Resend (${countdown}s)` : 'Resend OTP'}
            </button>
          </div>
        </div>
      )}

      {/* ── STEP: PROFILE (Sign Up only) ── */}
      {step === STEP.PROFILE && (
        <form onSubmit={handleProfileSubmit} className="fade-in">
          <div className="card" style={{ borderColor: 'rgba(79,142,247,0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'var(--accent-glow)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <User size={17} color="var(--accent)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Complete Your Profile</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Just 30 seconds to get protected</div>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input
                id="name-input"
                className="input-field"
                type="text"
                placeholder="e.g. Ravi Kumar"
                value={profile.name}
                onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                required
                autoFocus
              />
            </div>

            <div className="input-group">
              <label className="input-label"><MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />City</label>
              <select id="city-select" className="input-field" value={profile.city}
                onChange={e => setProfile(p => ({ ...p, city: e.target.value }))}>
                {['Hyderabad', 'Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'].map(c =>
                  <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="input-group">
              <label className="input-label"><Truck size={12} style={{ display: 'inline', marginRight: 4 }} />Vehicle Type</label>
              <select id="vehicle-select" className="input-field" value={profile.vehicleType}
                onChange={e => setProfile(p => ({ ...p, vehicleType: e.target.value }))}>
                {['Bicycle', 'Scooter', 'Motorcycle', 'Electric Bike', 'Auto Rickshaw'].map(v =>
                  <option key={v}>{v}</option>)}
              </select>
            </div>

            <div className="input-group">
              <label className="input-label"><Clock size={12} style={{ display: 'inline', marginRight: 4 }} />Daily Working Hours</label>
              <select id="hours-select" className="input-field" value={profile.dailyHours}
                onChange={e => setProfile(p => ({ ...p, dailyHours: e.target.value }))}>
                {['4', '6', '8', '10', '12'].map(h => <option key={h} value={h}>{h} hours</option>)}
              </select>
            </div>

            <button id="complete-profile-btn" type="submit" className="btn btn-primary"
              disabled={loading || !profile.name.trim()} style={{ marginTop: 8 }}>
              {loading ? <span className="spinner" /> : '🛡️ Create Account & Get Protected'}
            </button>
          </div>
        </form>
      )}

      {/* Trust badges */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: 20, marginTop: 28,
        flexWrap: 'wrap',
      }}>
        {['🔒 Bank-grade security', '⚡ Instant payouts', '🤖 AI risk engine'].map(item => (
          <span key={item} style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 500 }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
