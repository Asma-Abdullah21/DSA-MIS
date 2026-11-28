import axios from 'axios';

const axiosClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || '/api/v1/admin',
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = window.localStorage.getItem('dsa_access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Correlation ID for server-side append-only audit trail
    config.headers['X-Client-Request-Id'] = `REQ-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;
      if (status === 401) {
        window.localStorage.removeItem('dsa_access_token');
        window.localStorage.setItem('dsa_mis_admin_user', JSON.stringify(null));
        window.dispatchEvent(new Event('dsa:session-expired'));
      }
      if (status === 403) {
        console.warn('Least-privilege policy blocked unauthorized resource access.');
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
