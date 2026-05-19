import api from './api';

export const fetchPrefs  = ()        => api.get('/prefs');
export const updatePrefs = (patch)   => api.put('/prefs', patch);
