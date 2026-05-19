import api from './api';

export const fetchPosts    = (kind)            => api.get('/community/posts', { params: { kind } });
export const createPost    = (payload)         => api.post('/community/posts', payload);
export const togglePostLike = (postId)         => api.post(`/community/posts/${postId}/like`);
export const fetchReplies  = (postId)          => api.get(`/community/posts/${postId}/replies`);
export const addReply      = (postId, body)    => api.post(`/community/posts/${postId}/replies`, { body });
