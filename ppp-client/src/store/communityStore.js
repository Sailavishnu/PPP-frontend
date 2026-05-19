import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  EXPERIENCE_POSTS,
  TIPS_POSTS,
  POST_REPLIES,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES,
} from '../data/mockData';
import {
  fetchPosts,
  createPost,
  togglePostLike,
  fetchReplies,
  addReply as apiAddReply,
} from '../services/communityService';
import {
  fetchConversations,
  startDM as apiStartDM,
  fetchMessages,
  sendMessage as apiSendMessage,
  markConversationRead,
} from '../services/chatService';
import { useAuthStore } from './authStore';

// Mongo ObjectIds are 24-char hex. Mock ids (e1, g_amazon, etc.) aren't —
// skip API calls for them so we don't 404 on local-only data.
const isDbId = (id) => typeof id === 'string' && /^[a-f0-9]{24}$/i.test(id);

// Normalize a server post → the shape the UI components already expect.
const normalizePost = (p) => ({
  id:            p._id ?? p.id,
  authorId:      p.authorId,
  kind:          p.kind,
  company:       p.company,
  role:          p.role,
  round:         p.round,
  year:          p.year,
  title:         p.title,
  body:          p.body,
  likes:         p.likes ?? 0,
  repliesCount: p.repliesCount ?? 0,
  createdAt:     p.createdAt,
});

const normalizeReply = (r) => ({
  id:        r._id ?? r.id,
  authorId:  r.authorId,
  body:      r.body,
  createdAt: r.createdAt,
});

const normalizeMessage = (m) => ({
  id:        m._id ?? m.id,
  authorId:  m.authorId,
  body:      m.body,
  createdAt: m.createdAt,
});

const normalizeConvo = (c) => ({
  id:      c._id ?? c.id,
  type:    c.type,
  name:    c.name,
  company: c.company,
  peerId:  c.type === 'dm'
    ? (c.peerId ?? null)  // server doesn't fill this — Messages.jsx derives via participants if needed
    : undefined,
  unread:  c.unread ?? 0,
});

export const useCommunityStore = create(
  persist(
    (set, get) => ({

      // ── Posts ───────────────────────────────────────────────────────────────
      experiencePosts: EXPERIENCE_POSTS,
      tipsPosts:       TIPS_POSTS,
      replies:         POST_REPLIES,
      likedPosts:      [],

      // Pull posts from server. Falls back silently on error (keeps local cache).
      syncPosts: async () => {
        if (!useAuthStore.getState().token) return;
        try {
          const [exp, tip] = await Promise.all([
            fetchPosts('experience'),
            fetchPosts('tip'),
          ]);
          const expPosts = exp.data.posts.map(normalizePost);
          const tipPosts = tip.data.posts.map(normalizePost);

          const liked = [
            ...exp.data.posts.filter(p => p.likedByMe).map(p => p._id),
            ...tip.data.posts.filter(p => p.likedByMe).map(p => p._id),
          ];

          set({
            experiencePosts: expPosts,
            tipsPosts:       tipPosts,
            likedPosts:      liked,
          });
        } catch (err) {
          console.warn('community: failed to sync posts', err.message);
        }
      },

      togglePostLike: async (postId, kind) => {
        // Optimistic update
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

        if (!useAuthStore.getState().token || !isDbId(postId)) return;
        try {
          await togglePostLike(postId);
        } catch (err) {
          // Roll back on failure
          console.warn('community: like toggle failed, rolling back', err.message);
          const rollbackDelta = -delta;
          const rollback = list => list.map(p => p.id === postId ? { ...p, likes: p.likes + rollbackDelta } : p);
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
        if (!useAuthStore.getState().token || !isDbId(postId)) return;
        try {
          const res = await fetchReplies(postId);
          const list = res.data.replies.map(normalizeReply);
          set(state => ({ replies: { ...state.replies, [postId]: list } }));
        } catch (err) {
          console.warn('community: failed to load replies', err.message);
        }
      },

      addReply: async (postId, body, kind) => {
        // Optimistic placeholder
        const tempId  = 'r_' + Date.now();
        const tempReply = {
          id: tempId,
          authorId: 'me',
          body,
          createdAt: new Date().toISOString(),
        };
        const bump = list => list.map(p => p.id === postId ? { ...p, repliesCount: p.repliesCount + 1 } : p);
        set(state => ({
          replies: { ...state.replies, [postId]: [...(state.replies[postId] || []), tempReply] },
          experiencePosts: kind === 'experience' ? bump(state.experiencePosts) : state.experiencePosts,
          tipsPosts:       kind === 'tip'        ? bump(state.tipsPosts)       : state.tipsPosts,
        }));

        if (!useAuthStore.getState().token || !isDbId(postId)) return;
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
          id: tempId,
          authorId: 'me',
          kind,
          likes: 0,
          repliesCount: 0,
          createdAt: new Date().toISOString(),
          ...payload,
        };
        set(state => kind === 'experience'
          ? { experiencePosts: [tempPost, ...state.experiencePosts] }
          : { tipsPosts:       [tempPost, ...state.tipsPosts] });

        if (!useAuthStore.getState().token) return tempPost;
        try {
          const res = await createPost({ kind, ...payload });
          const real = normalizePost(res.data.post);
          set(state => kind === 'experience'
            ? { experiencePosts: state.experiencePosts.map(p => p.id === tempId ? real : p) }
            : { tipsPosts:       state.tipsPosts.map(p => p.id === tempId ? real : p) });
          return real;
        } catch (err) {
          console.warn('community: post save failed, keeping local copy', err.message);
          return tempPost;
        }
      },

      // ── Chat ────────────────────────────────────────────────────────────────
      conversations: INITIAL_CONVERSATIONS,
      messages:      INITIAL_MESSAGES,
      activeChatId:  null,

      syncConversations: async () => {
        if (!useAuthStore.getState().token) return;
        try {
          const res = await fetchConversations();
          set({ conversations: res.data.conversations.map(normalizeConvo) });
        } catch (err) {
          console.warn('community: failed to sync conversations', err.message);
        }
      },

      loadMessages: async (chatId) => {
        if (!useAuthStore.getState().token || !isDbId(chatId)) return;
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
        if (id && useAuthStore.getState().token && isDbId(id)) {
          try {
            await markConversationRead(id);
          } catch (err) {
            console.warn('community: markRead failed', err.message);
          }
        }
      },

      sendMessage: async (chatId, body) => {
        const tempId = 'm_' + Date.now();
        const tempMsg = {
          id: tempId,
          authorId: 'me',
          body,
          createdAt: new Date().toISOString(),
        };
        set(state => ({
          messages: { ...state.messages, [chatId]: [...(state.messages[chatId] || []), tempMsg] },
        }));

        if (!useAuthStore.getState().token || !isDbId(chatId)) return;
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

      startDM: async (peerId) => {
        const existing = get().conversations.find(c => c.type === 'dm' && c.peerId === peerId);
        if (existing) return existing.id;

        if (useAuthStore.getState().token) {
          try {
            const res = await apiStartDM(peerId);
            const convo = normalizeConvo({ ...res.data.conversation, peerId });
            set(state => ({
              conversations: [convo, ...state.conversations],
              messages:      { ...state.messages, [convo.id]: [] },
            }));
            return convo.id;
          } catch (err) {
            console.warn('community: startDM failed, using local-only convo', err.message);
          }
        }

        // Fallback: local-only DM
        const id = 'd_' + peerId;
        const newConv = { id, type: 'dm', peerId, unread: 0 };
        set(state => ({
          conversations: [newConv, ...state.conversations],
          messages:      { ...state.messages, [id]: [] },
        }));
        return id;
      },

      totalUnread: () => get().conversations.reduce((sum, c) => sum + (c.unread || 0), 0),

      reset: () => set({
        experiencePosts: EXPERIENCE_POSTS,
        tipsPosts:       TIPS_POSTS,
        replies:         POST_REPLIES,
        likedPosts:      [],
        conversations:   INITIAL_CONVERSATIONS,
        messages:        INITIAL_MESSAGES,
        activeChatId:    null,
      }),
    }),
    { name: 'ppp-community' }
  )
);
