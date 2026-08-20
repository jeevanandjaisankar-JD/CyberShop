import axios from 'axios';

const api = axios.create({
  // Vite proxies this path locally. In production, VITE_API_URL points to the
  // deployed API (for example, https://cybershop-api.onrender.com/api).
  baseURL: import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach Bearer token to all outgoing requests
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('cybershop_user');
    if (userInfo) {
      try {
        const parsed = JSON.parse(userInfo);
        if (parsed.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch (err) {
        console.error('Error parsing stored user token:', err);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
