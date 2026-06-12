import axios from 'axios';

const adminApi = axios.create({
  baseURL: import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:5000/api/admin',
  timeout: 12000,
  withCredentials: true,
});

adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('admin:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export const loginAdmin = (credentials) =>
  adminApi.post('/auth/login', credentials).then((response) => response.data);

export const logoutAdmin = () =>
  adminApi.post('/auth/logout').then((response) => response.data);

export const verifyAdminSession = () =>
  adminApi.get('/auth/session').then((response) => response.data);

export const getDashboard = () =>
  adminApi.get('/dashboard').then((response) => response.data);

export const getAnalytics = () =>
  adminApi.get('/analytics').then((response) => response.data);

export const getUsers = (params = {}) =>
  adminApi.get('/users', { params }).then((response) => response.data);

export const getUserById = (id) =>
  adminApi.get(`/users/${id}`).then((response) => response.data);

export const suspendUser = (id) =>
  adminApi.patch(`/users/${id}/suspend`).then((response) => response.data);

export const reactivateUser = (id) =>
  adminApi.patch(`/users/${id}/reactivate`).then((response) => response.data);

export const updateAdminNotes = (id, notes) =>
  adminApi.patch(`/users/${id}/notes`, { notes }).then((response) => response.data);

export const getSupportTickets = (params = {}) =>
  adminApi.get('/support', { params }).then((response) => response.data);

export const getSupportTicketById = (id) =>
  adminApi.get(`/support/${id}`).then((response) => response.data);

export const updateSupportTicket = (id, payload) =>
  adminApi.patch(`/support/${id}`, payload).then((response) => response.data);

export const replyToSupportTicket = (id, payload) =>
  adminApi.post(`/support/${id}/reply`, payload).then((response) => response.data);

export default adminApi;
