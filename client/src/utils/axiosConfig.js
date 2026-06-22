import axios from 'axios';

// In production (Vercel), uses VITE_API_URL = your Render backend URL
// In local dev, falls back to localhost:5000
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear authentication context
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Force page redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
