import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

/**
 * Reusable Axios instance with base configuration
 */
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor: Inject JWT token into every request
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor: Global error handling (e.g., 401 Unauthorized)
 */
api.interceptors.response.use(
  (response) => {
    // Standard response format: { success: true, message: "...", data: {...} }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Clear session on unauthorized (token expired)
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

/**
 * AUTH SERVICES
 */
export const authService = {
  login: async (email, password) => {
    return await api.post('/auth/login', { email, password });
  },
  register: async (name, email, password, role = 'student') => {
    return await api.post('/auth/register', { name, email, password, role });
  },
};

/**
 * CAREER SERVICES
 */
export const careerPathService = {
  getAll: async () => await api.get('/career-paths'),
  getById: async (id) => await api.get(`/career-paths/${id}`),
  create: async (data) => await api.post('/career-paths', data),
  update: async (id, data) => await api.put(`/career-paths/${id}`, data),
  delete: async (id) => await api.delete(`/career-paths/${id}`),
};

/**
 * COURSE SERVICES
 */
export const courseService = {
  getAll: async () => await api.get('/courses'),
  getById: async (id) => await api.get(`/courses/${id}`),
  getByCareerPath: async (careerPathId) => await api.get(`/courses/career-path/${careerPathId}`),
  create: async (data) => await api.post('/courses', data),
  update: async (id, data) => await api.put(`/courses/${id}`, data),
  delete: async (id) => await api.delete(`/courses/${id}`),
};

/**
 * USER SERVICES
 */
export const userService = {
  getProfile: async (id) => await api.get(`/users/profile/${id}`),
  getCounselors: async () => await api.get('/users/counselors'),
  getStudents: async () => await api.get('/users/students'),
};

/**
 * APPOINTMENT SERVICES
 */
export const appointmentService = {
  book: async (data) => await api.post('/appointments', data),
  getForUser: async (userId, role = 'ROLE_STUDENT') =>
    await api.get(`/appointments/user/${userId}?role=${role}`),
  updateStatus: async (id, status) =>
    await api.put(`/appointments/${id}/status?status=${status}`),
  getAll: async () => await api.get('/appointments'),
};

/**
 * FEEDBACK SERVICES
 */
export const feedbackService = {
  submit: async (data) => await api.post('/feedback', data),
  getAll: async () => await api.get('/feedback'),
  delete: async (id) => await api.delete(`/feedback/${id}`),
};

/**
 * RECOMMENDATION SERVICES
 */
export const recommendationService = {
  create: async (data) => await api.post('/recommendations', data),
  getForUser: async (userId) => await api.get(`/recommendations/user/${userId}`),
  getAll: async () => await api.get('/recommendations'),
};

export default api;
