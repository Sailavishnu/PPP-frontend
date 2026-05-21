import api from './api';

export const signup         = (data)            => api.post('/auth/signup', data);
export const login          = (data)            => api.post('/auth/login', data);
export const googleAuth     = (data)            => api.post('/auth/google', data);
export const forgotPassword = (email)           => api.post('/auth/forgot-password', { email });
export const resetPassword  = (token, password) => api.post(`/auth/reset-password/${token}`, { password });
export const getMe          = ()                => api.get('/auth/me');
export const saveOnboarding = (data)            => api.put('/auth/onboarding', data);
export const updateProfile  = (data)            => api.put('/auth/profile', data);
export const logout         = ()                => api.post('/auth/logout');
