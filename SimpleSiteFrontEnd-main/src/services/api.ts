import axios from 'axios';
import { User, LoginCredentials } from '../types';

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// Login API request
export const loginRequest = async (credentials: LoginCredentials): Promise<User> => {
  const { email, password } = credentials;
  const response = await api.post<User>(`/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
  return response.data;
};

// Add request interceptor for logging (optional)
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);