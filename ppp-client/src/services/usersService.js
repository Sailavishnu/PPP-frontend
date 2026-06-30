import api from './api';

export const fetchUsers      = (role)   => api.get('/users', { params: { role } });
export const fetchScoreboard = ()       => api.get('/users', { params: { sort: 'xp' } });
export const fetchBlocked    = ()       => api.get('/users/blocked');
export const fetchUser       = (id)     => api.get(`/users/${id}`);
export const blockUser       = (id)     => api.post(`/users/${id}/block`);
export const unblockUser     = (id)     => api.post(`/users/${id}/unblock`);
export const unblockMany     = (ids)    => api.post('/users/unblock-many', { ids });
export const completeRoadmapTopic = (topicKey) => api.post('/users/roadmap/complete-topic', { topicKey });
export const completeRoadmapStage = (stageId, xpReward) => api.post('/users/roadmap/complete-stage', { stageId, xpReward });
