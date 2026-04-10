import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  }
);

// Auth endpoints
export const authAPI = {
  signup: (data) => apiClient.post('/auth/signup', data),
  login: (data) => apiClient.post('/auth/login', data),
  verify: () => apiClient.get('/auth/verify'),
};

// User endpoints
export const userAPI = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
  getStats: () => apiClient.get('/users/stats'),
  addXP: (xp) => apiClient.post('/users/xp', { xp }),
  startLanguage: (languageId) => apiClient.post('/users/language/start', { languageId }),
};

// Language endpoints
export const languageAPI = {
  getAll: () => apiClient.get('/languages'),
  getOne: (id) => apiClient.get(`/languages/${id}`),
  getLessons: (languageId) => apiClient.get(`/languages/${languageId}/lessons`),
  getLesson: (id) => apiClient.get(`/languages/lesson/${id}`),
};

// Game endpoints
export const gameAPI = {
  saveScore: (data) => apiClient.post('/games/score', data),
  getHistory: () => apiClient.get('/games/history'),
  getStats: (languageId) => apiClient.get(`/games/stats/${languageId}`),
};

// Quiz endpoints
export const quizAPI = {
  submit: (data) => apiClient.post('/quiz/submit', data),
  getHistory: () => apiClient.get('/quiz/history'),
  getStats: (languageId) => apiClient.get(`/quiz/stats/${languageId}`),
};

export default apiClient;
