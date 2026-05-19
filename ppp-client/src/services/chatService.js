import api from './api';

export const fetchConversations = ()                  => api.get('/chat/conversations');
export const startDM            = (peerId)            => api.post('/chat/conversations/dm', { peerId });
export const fetchMessages      = (convoId)           => api.get(`/chat/conversations/${convoId}/messages`);
export const sendMessage        = (convoId, body)     => api.post(`/chat/conversations/${convoId}/messages`, { body });
export const markConversationRead = (convoId)         => api.post(`/chat/conversations/${convoId}/read`);
