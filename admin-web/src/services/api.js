import axios from 'axios';

const API_BASE = 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors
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

// Auth
export const login = async (username, password) => {
  const response = await api.post('/admin/auth/login', { username, password });
  return response.data;
};

export const register = async (userData) => {
  const response = await api.post('/admin/auth/register', userData);
  return response.data;
};

// Doctors
export const getDoctors = async (status = null) => {
  const params = status ? { status } : {};
  const response = await api.get('/doctors', { params });
  return response.data;
};

export const getDoctor = async (doctorId) => {
  const response = await api.get(`/doctors/${doctorId}`);
  return response.data;
};

export const createDoctor = async (doctorData) => {
  const response = await api.post('/doctors', doctorData);
  return response.data;
};

export const updateDoctor = async (doctorId, doctorData) => {
  const response = await api.put(`/doctors/${doctorId}`, doctorData);
  return response.data;
};

export const deleteDoctor = async (doctorId) => {
  await api.delete(`/doctors/${doctorId}`);
};

// Sessions
export const searchSessions = async (doctorId = null, date = null) => {
  const response = await api.post('/sessions/search', {
    doctor_id: doctorId || undefined,
    date: date || undefined,
  });
  return response.data;
};

export const getSession = async (sessionId) => {
  const response = await api.get(`/sessions/${sessionId}`);
  return response.data;
};

export const getSessionQueues = async (sessionId) => {
  const response = await api.get(`/sessions/${sessionId}/queues`);
  return response.data;
};

export const createSession = async (sessionData) => {
  const response = await api.post('/sessions', sessionData);
  return response.data;
};

export const updateSession = async (sessionId, sessionData) => {
  const response = await api.put(`/sessions/${sessionId}`, sessionData);
  return response.data;
};

export const deleteSession = async (sessionId) => {
  await api.delete(`/sessions/${sessionId}`);
};

export const startSession = async (sessionId) => {
  const response = await api.post(`/sessions/${sessionId}/start`);
  return response.data;
};

export const endSession = async (sessionId) => {
  const response = await api.post(`/sessions/${sessionId}/end`);
  return response.data;
};

export const updateQueue = async (sessionId, action, queueNumber = null) => {
  const response = await api.post(`/sessions/${sessionId}/queue`, {
    action,
    queue_number: queueNumber,
  });
  return response.data;
};

export default api;
