import axios from 'axios';

// In production (Vercel), set VITE_API_URL to your backend Vercel URL.
// e.g. https://farmpulse-api.vercel.app
// In development, Vite's proxy forwards /api → localhost:5000 automatically.
const BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT on every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('farmpulse_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Central error normaliser
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.message || err.message || 'Request failed';
    return Promise.reject(new Error(message));
  }
);

// ── Auth ──────────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

// ── Crops ─────────────────────────────────────────────────────────
export const cropsAPI = {
  list: () => api.get('/crops'),
  buyers: (params) => api.get('/crops/buyers', { params }),
};

// ── Markets ───────────────────────────────────────────────────────
export const marketsAPI = {
  list: (crop) => api.get('/markets', { params: crop ? { crop } : {} }),
  priceHistory: (crop, market) => api.get('/markets/price-history', { params: { crop, market } }),
  weather: (location) => api.get('/markets/weather', { params: { location } }),
};

// ── Recommendations ───────────────────────────────────────────────
export const recommendationsAPI = {
  analyze: (data) => api.post('/recommendations/analyze', data),
};

// ── AI Chat ───────────────────────────────────────────────────────
export const aiAPI = {
  chat: (message, context) => api.post('/ai/chat', { message, context }),
};

export default api;
