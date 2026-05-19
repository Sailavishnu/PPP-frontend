import api from './api';

export const fetchNotifications = ()    => api.get('/notifications');
export const markNotifRead      = (id)  => api.post(`/notifications/${id}/read`);
export const markAllNotifsRead  = ()    => api.post('/notifications/read-all');
