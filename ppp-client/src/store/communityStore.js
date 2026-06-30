import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  fetchExperiences,
  createExperience,
  fetchTips,
  createTip,
  fetchReplies,
  addReply as apiAddReply,
  likePost as apiLikePost,
} from '../services/communityService';
import {
  fetchConversations,
  startDM as apiStartDM,
  fetchMessages,
  sendMessage as apiSendMessage,
  markConversationRead,
  deleteMessage as apiDeleteMessage,
  hideConversation as apiHideConversation,
  clearAllChats as apiClearAllChats,
} from '../services/chatService';
import { useAuthStore } from './authStore';
import { useUsersStore } from './usersStore';

const isDbId = (id) => typeof id === 'string' && /^[a-f0-9]{24}$/i.test(id);

const normalizePost = (p, defaultKind) => ({
  id:            p._id ?? p.id,
  authorId:      p.userId ?? p.authorId,
  kind:          p.kind ?? defaultKind,
  company:       p.company,
  role:          p.role,
  round:         p.round,
  year:          p.year,
  title:         p.title,
  body:          p.experienceText ?? p.tipContent ?? p.body,
  likes:         p.likes ?? 0,
  repliesCount:  p.repliesCount ?? 0,
  createdAt:     p.createdAt,
  tags:          p.tags || [],
  category:      p.category,
});

const normalizeReply = (r) => ({
  id:        r._id ?? r.id,
  authorId:  r.authorId,
  body:      r.body,
  createdAt: r.createdAt,
});

const normalizeMessage = (m) => ({
  id:        m._id ?? m.id,
  authorId:  typeof m.authorId === 'object' ? (m.authorId?._id ?? m.authorId?.id) : m.authorId,
  body:      m.body,
  createdAt: m.createdAt,
  deleted:   !!m.deleted || !!m.deletedForEveryone,
});

// Server populates `participants` with full user objects. We extract ids for the
// store and ingest the user records into usersStore so name/avatar always resolves.
function normalizeConvo(c, myId) {
  const populated = (c.participants || []).filter(p => p && typeof p === 'object' && (p._id || p.id));
  if (populated.length) useUsersStore.getState().ingest(populated);

  const participantIds = (c.participants || []).map(p =>
    typeof p === 'object' ? (p._id?.toString?.() ?? p._id ?? p.id) : p
  );

  let peerId = c.peerId;
  if (!peerId && c.type === 'dm' && myId) {
    peerId = participantIds.find(id => String(id) !== String(myId)) || null;
  }

  return {
    id:           c._id?.toString?.() ?? c._id ?? c.id,
    type:         c.type,
    name:         c.name,
    company:      c.company,
    participants: participantIds,
    peerId,
    unread:       c.unread ?? 0,
  };
}

export const useCommunityStore = create(
  persist(
    (set, get) => ({

      // ── Posts ───────────────────────────────────────────────────────────────
      // Always sourced from server via syncPosts. Empty initial state so a fresh
      // DB doesn't surface mock content.
      experiencePosts: [],
      tipsPosts:       [],
      replies:         {},
      likedPosts:      [],

      syncPosts: async () => {
        if (!useAuthStore.getState().isAuthenticated) return;
        try {
          // Use the already-imported service functions — no phantom fetchPosts needed.
          const [exp, tip] = await Promise.all([
            fetchExperiences(),
            fetchTips(),
          ]);
          const rawExp = exp.data.experiences ?? exp.data.posts ?? [];
          const rawTip = tip.data.tips        ?? tip.data.posts ?? [];
          const expPosts = rawExp.map(p => normalizePost(p, 'experience'));
          const tipPosts = rawTip.map(p => normalizePost(p, 'tip'));
          const liked = [
            ...rawExp.filter(p => p.likedByMe).map(p => p._id ?? p.id),
            ...rawTip.filter(p => p.likedByMe).map(p => p._id ?? p.id),
          ];
          set({ experiencePosts: expPosts, tipsPosts: tipPosts, likedPosts: liked });
        } catch (err) {
          console.warn('community: failed to sync posts', err.message);
        }
      },

      togglePostLike: async (postId, kind) => {
        const wasLiked = get().likedPosts.includes(postId);
        const delta = wasLiked ? -1 : 1;
        const updater = list => list.map(p => p.id === postId ? { ...p, likes: p.likes + delta } : p);
        set(state => ({
          likedPosts: wasLiked
            ? state.likedPosts.filter(id => id !== postId)
            : [...state.likedPosts, postId],
          experiencePosts: kind === 'experience' ? updater(state.experiencePosts) : state.experiencePosts,
          tipsPosts:       kind === 'tip'        ? updater(state.tipsPosts)       : state.tipsPosts,
        }));

        if (!useAuthStore.getState().isAuthenticated || !isDbId(postId)) return;
        try {
          await api.post(`/community/posts/${postId}/like`);
        } catch (err) {
          console.warn('community: like toggle failed, rolling back', err.message);
          const rollback = list => list.map(p => p.id === postId ? { ...p, likes: p.likes - delta } : p);
          set(state => ({
            likedPosts: wasLiked
              ? [...state.likedPosts, postId]
              : state.likedPosts.filter(id => id !== postId),
            experiencePosts: kind === 'experience' ? rollback(state.experiencePosts) : state.experiencePosts,
            tipsPosts:       kind === 'tip'        ? rollback(state.tipsPosts)       : state.tipsPosts,
          }));
        }
      },

      loadReplies: async (postId) => {
        if (!useAuthStore.getState().isAuthenticated || !isDbId(postId)) return;
        try {
          const res = await fetchReplies(postId);
          const list = res.data.replies.map(normalizeReply);
          set(state => ({ replies: { ...state.replies, [postId]: list } }));
        } catch (err) {
          console.warn('community: failed to load replies', err.message);
        }
      },

      addReply: async (postId, body, kind) => {
        const tempId = 'r_' + Date.now();
        const tempReply = { id: tempId, authorId: 'me', body, createdAt: new Date().toISOString() };
        const bump = list => list.map(p => p.id === postId ? { ...p, repliesCount: p.repliesCount + 1 } : p);
        set(state => ({
          replies: { ...state.replies, [postId]: [...(state.replies[postId] || []), tempReply] },
          experiencePosts: kind === 'experience' ? bump(state.experiencePosts) : state.experiencePosts,
          tipsPosts:       kind === 'tip'        ? bump(state.tipsPosts)       : state.tipsPosts,
        }));

        if (!useAuthStore.getState().isAuthenticated || !isDbId(postId)) return;
        try {
          const res = await apiAddReply(postId, body);
          const real = normalizeReply(res.data.reply);
          set(state => ({
            replies: {
              ...state.replies,
              [postId]: (state.replies[postId] || []).map(r => r.id === tempId ? real : r),
            },
          }));
        } catch (err) {
          console.warn('community: reply save failed', err.message);
        }
      },

      addPost: async (kind, payload) => {
        const tempId = (kind === 'experience' ? 'e_' : 't_') + Date.now();
        const tempPost = {
          id: tempId, authorId: 'me', kind,
          likes: 0, repliesCount: 0, createdAt: new Date().toISOString(),
          ...payload,
          // normalise temp body for display
          body: payload.experienceText ?? payload.tipContent ?? payload.body ?? '',
        };
        set(state => kind === 'experience'
          ? { experiencePosts: [tempPost, ...state.experiencePosts] }
          : { tipsPosts:       [tempPost, ...state.tipsPosts] });

        if (!useAuthStore.getState().isAuthenticated) return tempPost;
        try {
          const res = kind === 'experience'
            ? await createExperience(payload)
            : await createTip(payload);
          const real = normalizePost(res.data.experience ?? res.data.tip ?? res.data.post, kind);
          set(state => kind === 'experience'
            ? { experiencePosts: state.experiencePosts.map(p => p.id === tempId ? real : p) }
            : { tipsPosts:       state.tipsPosts.map(p => p.id === tempId ? real : p) });
          return real;
        } catch (err) {
          console.warn('community: post save failed, keeping local copy', err.message);
          return tempPost;
        }
      },

      // ── Chat ───────────────────────────────────────────────────────────────
      // Note: starts empty. We only display server-backed conversations now;
      // legacy mock seeds were the source of "Unknown" rows.
      conversations: [],
      messages:      {},
      activeChatId:  null,

      syncConversations: async () => {
        if (!useAuthStore.getState().isAuthenticated) return;
        try {
          const res = await fetchConversations();
          const myId = useAuthStore.getState().user?.id;
          set({ conversations: res.data.conversations.map(c => normalizeConvo(c, myId)) });
        } catch (err) {
          console.warn('community: failed to sync conversations', err.message);
        }
      },

      loadMessages: async (chatId) => {
        if (!useAuthStore.getState().isAuthenticated || !isDbId(chatId)) return;
        try {
          const res = await fetchMessages(chatId);
          const list = res.data.messages.map(normalizeMessage);
          set(state => ({ messages: { ...state.messages, [chatId]: list } }));
        } catch (err) {
          console.warn('community: failed to load messages', err.message);
        }
      },

      setActiveChat: async (id) => {
        set(state => ({
          activeChatId: id,
          conversations: state.conversations.map(c =>
            c.id === id ? { ...c, unread: 0 } : c
          ),
        }));
        if (id && useAuthStore.getState().isAuthenticated && isDbId(id)) {
          try { await markConversationRead(id); }
          catch (err) { console.warn('community: markRead failed', err.message); }
        }
      },

      sendMessage: async (chatId, body) => {
        const tempId = 'm_' + Date.now();
        const myId = useAuthStore.getState().user?.id;
        const tempMsg = { id: tempId, authorId: myId || 'me', body, createdAt: new Date().toISOString() };
        set(state => ({
          messages: { ...state.messages, [chatId]: [...(state.messages[chatId] || []), tempMsg] },
        }));

        if (!useAuthStore.getState().isAuthenticated || !isDbId(chatId)) return;
        try {
          const res = await apiSendMessage(chatId, body);
          const real = normalizeMessage(res.data.message);
          set(state => ({
            messages: {
              ...state.messages,
              [chatId]: (state.messages[chatId] || []).map(m => m.id === tempId ? real : m),
            },
          }));
        } catch (err) {
          console.warn('community: sendMessage failed', err.message);
        }
      },

      receiveMessage: (chatId, rawMsg) => {
        const msg = normalizeMessage(rawMsg);
        set(state => {
          const chatMsgs = state.messages[chatId] || [];
          if (chatMsgs.some(m => m.id === msg.id)) return state; // dedupe
          
          const isMsgActive = state.activeChatId === chatId;
          
          return {
            messages: { ...state.messages, [chatId]: [...chatMsgs, msg] },
            conversations: state.conversations.map(c => {
              if (c.id === chatId) {
                return {
                  ...c,
                  unread: isMsgActive ? 0 : (c.unread || 0) + 1,
                  lastMessageAt: msg.createdAt,
                };
              }
              return c;
            }).sort((a, b) => new Date(b.lastMessageAt || 0) - new Date(a.lastMessageAt || 0))
          };
        });
      },

      deleteMessage: async (chatId, msgId, scope = 'me') => {
        // Optimistic: remove (for 'me') or mark deleted (for 'everyone')
        set(state => {
          const list = state.messages[chatId] || [];
          const next = scope === 'me'
            ? list.filter(m => m.id !== msgId)
            : list.map(m => m.id === msgId ? { ...m, deleted: true, body: '' } : m);
          return { messages: { ...state.messages, [chatId]: next } };
        });
        if (!useAuthStore.getState().isAuthenticated || !isDbId(chatId) || !isDbId(msgId)) return;
        try {
          await apiDeleteMessage(chatId, msgId, scope);
        } catch (err) {
          console.warn('community: deleteMessage failed', err.message);
          await get().loadMessages(chatId); // resync on failure
        }
      },

      clearAllChats: async () => {
        const ids = get().conversations.map(c => c.id);
        set({ conversations: [], activeChatId: null, messages: {} });
        if (!useAuthStore.getState().isAuthenticated) return;
        try { await apiClearAllChats(); }
        catch (err) {
          console.warn('community: clearAllChats failed', err.message);
          await get().syncConversations();
        }
      },

      hideConversation: async (chatId) => {
        // Optimistic: drop from sidebar locally
        set(state => ({
          conversations: state.conversations.filter(c => c.id !== chatId),
          activeChatId:  state.activeChatId === chatId ? null : state.activeChatId,
          messages:      { ...state.messages, [chatId]: undefined },
        }));
        if (!useAuthStore.getState().isAuthenticated || !isDbId(chatId)) return;
        try {
          await apiHideConversation(chatId);
        } catch (err) {
          console.warn('community: hideConversation failed', err.message);
          await get().syncConversations();
        }
      },

      startDM: async (peerId) => {
        const myId = useAuthStore.getState().user?.id;
        const existing = get().conversations.find(c =>
          c.type === 'dm' && (c.peerId === peerId || (c.participants || []).includes(peerId))
        );
        if (existing) return existing.id;

        if (useAuthStore.getState().isAuthenticated && isDbId(peerId)) {
          try {
            const res = await apiStartDM(peerId);
            const convo = normalizeConvo(res.data.conversation, myId);
            set(state => ({
              conversations: [convo, ...state.conversations.filter(c => c.id !== convo.id)],
              messages:      { ...state.messages, [convo.id]: state.messages[convo.id] || [] },
            }));
            return convo.id;
          } catch (err) {
            console.warn('community: startDM failed', err.message);
            return null;
          }
        }
        return null;
      },

      totalUnread: () => get().conversations.reduce((sum, c) => sum + (c.unread || 0), 0),

      reset: () => set({
        experiencePosts: [],
        tipsPosts:       [],
        replies:         {},
        likedPosts:      [],
        conversations:   [],
        messages:        {},
        activeChatId:    null,
      }),
    }),
    {
      name: 'ppp-community',
      // Don't persist chat — always re-fetch from server. This kills "Unknown" rows
      // left over from old localStorage shape.
      partialize: (s) => ({
        experiencePosts: s.experiencePosts,
        tipsPosts:       s.tipsPosts,
        replies:         s.replies,
        likedPosts:      s.likedPosts,
      }),
    }
  )
);
