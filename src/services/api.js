import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Add auth token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const projectAPI = {
  getAll: () => API.get('/projects'),
  getById: (id) => API.get(`/projects/${id}`),
  create: (data) => API.post('/projects', data),
  update: (id, data) => API.put(`/projects/${id}`, data),
  delete: (id) => API.delete(`/projects/${id}`),
};

export const taskAPI = {
  getAll: (projectId) => API.get(`/projects/${projectId}/tasks`),
  create: (projectId, data) => API.post(`/projects/${projectId}/tasks`, data),
  update: (projectId, taskId, data) => API.put(`/projects/${projectId}/tasks/${taskId}`, data),
  delete: (projectId, taskId) => API.delete(`/projects/${projectId}/tasks/${taskId}`),
  assignUsers: (projectId, taskId, userIds) => 
    API.post(`/projects/${projectId}/tasks/${taskId}/assign-users`, { user_ids: userIds }),
};

export const employeeAPI = {
  getAll: () => API.get('/employees'),
  create: (data) => API.post('/employees', data),
};

export default API;