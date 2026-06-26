import api from './api';

export const googleAuth     = (data)            => api.post('/auth/google', data);
export const getMe          = ()                => api.get('/auth/me');
export const saveOnboarding = (data)            => api.put('/auth/onboarding', data);
export const updateProfile  = (data)            => api.put('/auth/profile', data);
export const logout         = ()                => api.post('/auth/logout');
