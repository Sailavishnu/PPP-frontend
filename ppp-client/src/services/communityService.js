import api from './api';

export const fetchExperiences = ()              => api.get('/community/experiences');
export const createExperience = (payload)       => api.post('/community/experiences', payload);
export const fetchTips        = ()              => api.get('/community/tips');
export const createTip        = (payload)       => api.post('/community/tips', payload);

// Replies
export const fetchReplies     = (postId)        => api.get(`/community/posts/${postId}/replies`);
export const addReply         = (postId, body)  => api.post(`/community/posts/${postId}/replies`, { body });

// Like toggle
export const likePost         = (postId)        => api.post(`/community/posts/${postId}/like`);
