import axios from 'axios';
import Constants from 'expo-constants';

const explicit = process.env.EXPO_PUBLIC_API_URL;
let resolvedBase = explicit || '';

if (!resolvedBase) {
  const hostUri = (Constants.expoConfig && Constants.expoConfig.hostUri) || (Constants.manifest && Constants.manifest.debuggerHost) || '';
  const host = hostUri ? hostUri.split(':')[0] : '';
  if (host) {
    resolvedBase = `http://${host}:5000/api`;
  }
}

if (!resolvedBase) {
  resolvedBase = 'http://localhost:5000/api';
}

const api = axios.create({
  baseURL: resolvedBase,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  try {
    const method = (config.method || 'GET').toUpperCase();
    const url = `${config.baseURL || ''}${config.url || ''}`;
    console.log('API Request:', method, url);
  } catch (_) {}
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    try {
      const status = error.response && error.response.status;
      const url = error.config ? `${error.config.baseURL || ''}${error.config.url || ''}` : '';
      console.log('API Error:', error.message || 'Unknown error', status || 'no-status', url);
    } catch (_) {}
    return Promise.reject(error);
  }
);

export default api;
