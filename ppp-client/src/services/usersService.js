import api from './api';

export const fetchUsers      = (role)   => api.get('/users', { params: { role } });
export const fetchBlocked    = ()       => api.get('/users/blocked');
export const fetchUser       = (id)     => api.get(`/users/${id}`);
export const blockUser       = (id)     => api.post(`/users/${id}/block`);
export const unblockUser     = (id)     => api.post(`/users/${id}/unblock`);
export const unblockMany     = (ids)    => api.post('/users/unblock-many', { ids });
