import { useState } from 'react';
import { Droplets, Thermometer, Wind, AlertTriangle, CheckCircle, RefreshCw, Zap } from 'lucide-react';
import { calculateRiskScore, TRIGGERS, getActiveTriggers, getRiskLevel } from '../mockData.js';

const PRESETS = [
  { label: '🌧️ Heavy Rain', data: { rainfall: 62, temperature: 28, aqi: 95 } },
  { label: '🔥 Heatwave', data: { rainfall: 0, temperature: 45, aqi: 140 } },
  { label: '🌫️ High AQI', data: { rainfall: 0, temperature: 34, aqi: 340 } },
  { label: '✅ Normal', data: { rainfall: 2, temperature: 33, aqi: 110 } },
];

function GaugeBar({ value, max, thresholdVal, color, label, unit }) {
  const pct = Math.min((value / max) * 100, 100);
  const thresholdPct = Math.min((thresholdVal / max) * 100, 100);
  const exceeded = value > thresholdVal;
  const barColor = exceeded ? 'var(--red)' : color;
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 15, fontWeight: 700, color: barColor }}>{value}{unit}</span>
      </div>
      <div style={{ position: 'relative', background: 'var(--bg-secondary)', borderRadius: 100, height: 10 }}>
        <div style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}60, ${barColor})`, height: '100%', borderRadius: 100, transition: 'width 0.5s ease' }} />
        <div style={{ position: 'absolute', top: -3, left: `${thresholdPct}%`, width: 2, height: 16, background: 'var(--red)', borderRadius: 1, transform: 'translateX(-50%)' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: 'var(--text-muted)' }}>
        <span>0</span>
        <span style={{ color: 'var(--red)' }}>⚠ {thresholdVal}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </div>
  );
}

export default function MonitorPage({ weather, onWeatherChange, onTriggerClaim }) {
  const [current, setCurrent] = useState(weather);
  const [refreshing, setRefreshing] = useState(false);
  const [claimTriggered, setClaimTriggered] = useState(false);

  const riskScore = calculateRiskScore(current);
  const { level, color, badge } = getRiskLevel(riskScore);
  const triggers = getActiveTriggers(current);

  const applyPreset = (data) => {
    setClaimTriggered(false);
    setCurrent(prev => ({ ...prev, ...data }));
    onWeatherChange && onWeatherChange({ ...current, ...data });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      const r = { rainfall: Math.round(Math.random() * 80), temperature: Math.round(28 + Math.random() * 18), aqi: Math.round(50 + Math.random() * 350) };
      setCurrent(prev => ({ ...prev, ...r }));
      onWeatherChange && onWeatherChange({ ...current, ...r });
      setRefreshing(false);
    }, 1000);
  };

  const handleTriggerClaim = () => {
    setClaimTriggered(true);
    onTriggerClaim && onTriggerClaim(current, triggers);
  };

  return (
    <div className="screen fade-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1 className="page-title">Live <span className="gradient-text">Monitor</span></h1>
          <p>Real-time conditions in {current.city || 'Hyderabad'}</p>
        </div>
        <button id="refresh-weather-btn" onClick={handleRefresh} className="btn btn-secondary" style={{ width: 44, height: 44, padding: 0, borderRadius: 14 }}>
          <RefreshCw size={18} className={refreshing ? 'pulse' : ''} />
        </button>
      </div>

      {/* Risk Score */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="risk-ring-wrap">
          <div className="risk-ring" style={{ borderColor: color, background: `${color}10` }}>
            <span className="risk-number" style={{ color }}>{riskScore.toFixed(2)}</span>
            <span className="risk-sub">Risk Score</span>
          </div>
          <span className={`badge ${badge}`} style={{ fontSize: 13 }}>{level} Risk</span>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
            AI engine updates every hour · Last scan just now
          </p>
        </div>
      </div>

      {/* Presets / Simulate */}
      <p className="section-title">Simulate Conditions</p>
      <div className="scroll-x" style={{ marginBottom: 16 }}>
        {PRESETS.map((p, i) => (
          <button key={i} id={`preset-btn-${i}`} className="btn btn-secondary" onClick={() => applyPreset(p.data)}
            style={{ whiteSpace: 'nowrap', minWidth: 'auto', padding: '10px 14px', fontSize: 13, flex: 'none' }}>
            {p.label}
          </button>
        ))}
      </div>

      {/* Gauges */}
      <div className="card" style={{ marginBottom: 14 }}>
        <p className="section-title" style={{ marginBottom: 18 }}>Live Readings</p>
        <GaugeBar value={current.rainfall} max={120} thresholdVal={TRIGGERS.rain.threshold} color="var(--accent)" label="🌧️ Rainfall" unit="mm" />
        <GaugeBar value={current.temperature} max={55} thresholdVal={TRIGGERS.temp.threshold} color="var(--orange)" label="🌡️ Temperature" unit="°C" />
        <GaugeBar value={current.aqi} max={500} thresholdVal={TRIGGERS.aqi.threshold} color="var(--yellow)" label="🌫️ Air Quality (AQI)" unit="" />
      </div>

      {/* Triggers */}
      {triggers.length > 0 ? (
        <div style={{ marginBottom: 14 }}>
          {triggers.map((t, i) => (
            <div key={i} className="alert-banner alert-red">
              <AlertTriangle size={18} style={{ flexShrink: 0 }} />
              <div>
                <div className="alert-text">{t.icon} {t.label} — Trigger Activated!</div>
                <div className="alert-sub">Value: {t.value}{t.unit} / Threshold: {t.threshold}{t.unit}</div>
              </div>
            </div>
          ))}
          {!claimTriggered ? (
            <button id="trigger-claim-btn" className="btn btn-danger" onClick={handleTriggerClaim} style={{ marginTop: 10 }}>
              <Zap size={18} /> Auto-Trigger Claim
            </button>
          ) : (
            <div className="alert-banner alert-green" style={{ marginTop: 10 }}>
              <CheckCircle size={18} />
              <div>
                <div className="alert-text">Claim Triggered Successfully!</div>
                <div className="alert-sub">Payout is being processed. Check Claims tab.</div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="alert-banner alert-green">
          <CheckCircle size={18} />
          <div>
            <div className="alert-text">No disruptions detected</div>
            <div className="alert-sub">All readings are within safe thresholds</div>
          </div>
        </div>
      )}
    </div>
  );
}
