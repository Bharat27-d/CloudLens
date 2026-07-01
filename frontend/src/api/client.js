import axios from 'axios';

// ============================================
// CloudWise - Axios API Client
// ============================================

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cloudwise_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle token expiry
      if (status === 401) {
        localStorage.removeItem('cloudwise_token');
        window.location.href = '/login';
      }

      return Promise.reject(data?.error || { message: 'Request failed' });
    }

    if (error.request) {
      return Promise.reject({ message: 'Network error. Please check your connection.' });
    }

    return Promise.reject({ message: error.message });
  }
);

export default api;
