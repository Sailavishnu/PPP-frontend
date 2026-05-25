import api from './api';

export const saveTestResult  = (module, payload) => api.post(`/results/${module}`, payload);
export const fetchTestResults = (module)          => api.get(`/results/${module}`);
export const fetchTestResult  = (module, id)      => api.get(`/results/${module}/${id}`);
export const fetchResultHistory = (module)        => api.get('/results/history', { params: module ? { module } : {} });
