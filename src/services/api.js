import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://shopbridge-backend.onrender.com/api';

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) =>
    api.post('/auth/register', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export const usersApi = {
  getAll: () => api.get('/users'),
  updateStatus: (id, payload) => api.put(`/users/status/${id}`, payload),
  getProfile: () => api.get('/users/profile'),
  updateProfilePhoto: (payload) =>
    api.put('/users/profile-photo', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export const productsApi = {
  getAll: () => api.get('/products'),
  create: (payload) =>
    api.post('/products', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id) => api.delete(`/products/${id}`),
};

const safeParse = (value, fallback) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (_error) {
    return fallback;
  }
};

const isValidUser = (value) =>
  Boolean(
    value &&
      typeof value === 'object' &&
      typeof value.role === 'string' &&
      ['admin', 'user'].includes(value.role),
  );

export const getStoredUser = () => {
  const parsedUser = safeParse(localStorage.getItem('user'), null);
  return isValidUser(parsedUser) ? parsedUser : null;
};

export const getStoredCart = () => safeParse(localStorage.getItem('cart'), []);

export default api;
