import axios from 'axios';

const BASE_URL = 'http://localhost:8081';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('is_token');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

// ─── Auth ───────────────────────────────────────────────
export const sendOtp = (phone) =>
  api.post('/api/auth/send-otp', { phone });

export const verifyOtp = (phone, otp) =>
  api.post('/api/auth/verify-otp', { phone, otp });

export const registerProfile = (name, city, vehicleType, dailyHours) =>
  api.post('/api/auth/register', { name, city, vehicleType, dailyHours });

// ─── User ────────────────────────────────────────────────
export const getMe = () => api.get('/api/users/me');
export const updateProfile = (data) => api.put('/api/users/profile', data);

// ─── Policy ──────────────────────────────────────────────
export const getMyPolicy = () => api.get('/api/policies/my');
export const createPolicy = () => api.post('/api/policies');

// ─── Claims ──────────────────────────────────────────────
export const getMyClaims = () => api.get('/api/claims/my');
export const triggerClaim = (triggerType, reason, triggerValue) =>
  api.post('/api/claims/trigger', { triggerType, reason, triggerValue });

// ─── Risk ────────────────────────────────────────────────
export const getRiskScore = (rainfall, temperature, aqi) =>
  api.post('/api/risk/score', { rainfall, temperature, aqi });

export const getRiskThresholds = () => api.get('/api/risk/thresholds');

export default api;
