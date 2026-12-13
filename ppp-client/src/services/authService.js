import api from './api';

// ── OAuth ─────────────────────────────────────────────────────────────────────
export const googleAuth     = (data)            => api.post('/auth/google', data);

// ── Email/Password Auth ──────────────────────────────────────────────────────
export const register       = (data)            => api.post('/auth/register', data);
export const login          = (data)            => api.post('/auth/login', data);
export const verifyOTP      = (data)            => api.post('/auth/verify-otp', data);
export const resendOTP      = (data)            => api.post('/auth/resend-otp', data);
export const forgotPassword = (data)            => api.post('/auth/forgot-password', data);
export const resetPassword  = (data)            => api.post('/auth/reset-password', data);

// ── Common ───────────────────────────────────────────────────────────────────
export const getMe          = ()                => api.get('/auth/me');
export const saveOnboarding = (data)            => api.put('/auth/onboarding', data);
export const updateProfile  = (data)            => api.put('/auth/profile', data);
export const logout         = ()                => api.post('/auth/logout');
