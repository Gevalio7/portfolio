import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (username: string, password: string) =>
    api.post('/login', { username, password }),

  register: (username: string, password: string) =>
    api.post('/register', { username, password }),

  verify: () => api.get('/verify'),
};

export const userAPI = {
  getUsers: () => api.get('/users'),
  createUser: (user: any) => api.post('/users', user),
  updateUser: (id: number, user: any) => api.put(`/users/${id}`, user),
  deleteUser: (id: number) => api.delete(`/users/${id}`),
};

export default api;