import axios from 'axios';

const API_BASE = 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

// Bookings
export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const trackBooking = async (secureToken) => {
  const response = await api.get(`/bookings/${secureToken}`);
  return response.data;
};

export const getBookingByReference = async (bookingReference) => {
  const response = await api.get(`/bookings/reference/${bookingReference}`);
  return response.data;
};

export default api;
