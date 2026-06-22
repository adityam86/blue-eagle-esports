import axios from 'axios';

// Set base configurations
axios.defaults.baseURL = 'http://localhost:5000';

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
