// frontend/src/config/api.js - Centralized API Configuration

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    PROFILE: `${API_BASE_URL}/auth/profile`
  },

  // Customers
  CUSTOMERS: {
    LIST: `${API_BASE_URL}/customers`,
    GET: (id) => `${API_BASE_URL}/customers/${id}`,
    CREATE: `${API_BASE_URL}/customers`,
    UPDATE: (id) => `${API_BASE_URL}/customers/${id}`,
    DELETE: (id) => `${API_BASE_URL}/customers/${id}`
  },

  // Cars
  CARS: {
    LIST: `${API_BASE_URL}/cars`,
    GET: (id) => `${API_BASE_URL}/cars/${id}`,
    AVAILABLE: `${API_BASE_URL}/cars/available/list`,
    CREATE: `${API_BASE_URL}/cars`,
    UPDATE: (id) => `${API_BASE_URL}/cars/${id}`,
    DELETE: (id) => `${API_BASE_URL}/cars/${id}`
  },

  // Reservations
  RESERVATIONS: {
    LIST: `${API_BASE_URL}/reservations`,
    GET: (id) => `${API_BASE_URL}/reservations/${id}`,
    CREATE: `${API_BASE_URL}/reservations`,
    UPDATE: (id) => `${API_BASE_URL}/reservations/${id}`,
    DELETE: (id) => `${API_BASE_URL}/reservations/${id}`
  },

  // Payments
  PAYMENTS: {
    LIST: `${API_BASE_URL}/payments`,
    GET: (id) => `${API_BASE_URL}/payments/${id}`,
    CREATE: `${API_BASE_URL}/payments`,
    UPDATE: (id) => `${API_BASE_URL}/payments/${id}`,
    DELETE: (id) => `${API_BASE_URL}/payments/${id}`
  },

  // Invoices
  INVOICES: {
    LIST: `${API_BASE_URL}/invoices`,
    GET: (id) => `${API_BASE_URL}/invoices/${id}`,
    CREATE: `${API_BASE_URL}/invoices`,
    UPDATE: (id) => `${API_BASE_URL}/invoices/${id}`,
    DELETE: (id) => `${API_BASE_URL}/invoices/${id}`
  },

  // Health
  HEALTH: `${API_BASE_URL}/health`
};

// Axios Instance Configuration
export const createAxiosInstance = () => {
  const axios = require('axios');
  
  const instance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // Request interceptor
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

// Export singleton instance
export const api = createAxiosInstance();
