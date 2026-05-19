import api from './api';

export const fetchConversations  = ()                   => api.get('/chat/conversations');
export const startDM             = (peerId)             => api.post('/chat/conversations/dm', { peerId });
export const fetchMessages       = (convoId)            => api.get(`/chat/conversations/${convoId}/messages`);
export const sendMessage         = (convoId, body)      => api.post(`/chat/conversations/${convoId}/messages`, { body });
export const markConversationRead = (convoId)           => api.post(`/chat/conversations/${convoId}/read`);
export const deleteMessage       = (convoId, msgId, scope = 'me') =>
  api.delete(`/chat/conversations/${convoId}/messages/${msgId}`, { params: { scope } });
export const hideConversation    = (convoId)            => api.delete(`/chat/conversations/${convoId}`);
export const clearAllChats       = ()                   => api.post('/chat/clear-all');
