// Mock data store (shared state between pages)
export const mockUser = {
  id: 1,
  name: "Ravi Kumar",
  phone: "+91 98765 43210",
  city: "Hyderabad",
  vehicle: "Bicycle",
  hours: 8,
  avatar: "RK",
};

export const mockPolicy = {
  active: true,
  weeklyPremium: 82,
  basePremium: 50,
  riskScore: 0.8,
  factor: 40,
  coverage: 500,
  expiryDate: "2026-03-25",
};

export const mockWeather = {
  rainfall: 0,
  temperature: 33,
  aqi: 120,
  condition: "Clear",
  city: "Hyderabad",
};

export const mockClaims = [
  {
    id: "CLM-001",
    reason: "Heavy Rain (58mm)",
    amount: 180,
    timestamp: "2026-03-12 14:30",
    status: "Paid",
  },
  {
    id: "CLM-002",
    reason: "Heatwave (43°C)",
    amount: 150,
    timestamp: "2026-03-08 10:15",
    status: "Paid",
  },
  {
    id: "CLM-003",
    reason: "High Pollution (AQI 310)",
    amount: 200,
    timestamp: "2026-03-01 09:00",
    status: "Paid",
  },
];

export const TRIGGERS = {
  rain: { label: "Heavy Rain", threshold: 50, unit: "mm", icon: "🌧️" },
  temp: { label: "Heatwave", threshold: 42, unit: "°C", icon: "🔥" },
  aqi: { label: "High Pollution", threshold: 300, unit: "AQI", icon: "🌫️" },
};

// Mock AI Risk Engine
export function calculateRiskScore(weather) {
  let score = 0;
  const { rainfall, temperature, aqi } = weather;

  if (rainfall > 0) score += Math.min((rainfall / 100) * 0.45, 0.45);
  if (temperature > 30) score += Math.min(((temperature - 30) / 20) * 0.3, 0.3);
  if (aqi > 100) score += Math.min(((aqi - 100) / 400) * 0.25, 0.25);

  return Math.min(parseFloat(score.toFixed(2)), 1.0);
}

export function computePremium(riskScore) {
  return Math.round(50 + riskScore * 40);
}

export function getRiskLevel(score) {
  if (score < 0.35) return { level: "Low", color: "var(--green)", badge: "badge-green" };
  if (score < 0.65) return { level: "Moderate", color: "var(--yellow)", badge: "badge-yellow" };
  return { level: "High", color: "var(--red)", badge: "badge-red" };
}

export function getActiveTriggers(weather) {
  const triggers = [];
  if (weather.rainfall > TRIGGERS.rain.threshold)
    triggers.push({ ...TRIGGERS.rain, value: weather.rainfall });
  if (weather.temperature > TRIGGERS.temp.threshold)
    triggers.push({ ...TRIGGERS.temp, value: weather.temperature });
  if (weather.aqi > TRIGGERS.aqi.threshold)
    triggers.push({ ...TRIGGERS.aqi, value: weather.aqi });
  return triggers;
}
