import { create } from 'zustand';
import {
  fetchNotifications,
  markNotifRead,
  markAllNotifsRead,
  markNotifsByTarget,
} from '../services/notificationsService';
import { useAuthStore } from './authStore';

const normalize = (n) => ({
  id:         n._id ?? n.id,
  kind:       n.kind,
  fromUserId: n.fromUserId,
  title:      n.title,
  body:       n.body,
  targetUrl:  n.targetUrl,
  read:       n.read,
  createdAt:  n.createdAt,
});

let pollTimer = null;

export const useNotificationStore = create((set, get) => ({
  items: [],
  unread: 0,

  sync: async () => {
    if (!useAuthStore.getState().isAuthenticated) return;
    try {
      const res = await fetchNotifications();
      set({
        items:  res.data.items.map(normalize),
        unread: res.data.unread,
      });
    } catch (err) {
      console.warn('notifications: sync failed', err.message);
    }
  },

  // Start polling every N ms (default 15s). Idempotent.
  startPolling: (intervalMs = 15000) => {
    if (pollTimer) return;
    get().sync();
    pollTimer = setInterval(() => get().sync(), intervalMs);
  },
  stopPolling: () => {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  },

  markRead: async (id) => {
    set(state => ({
      items: state.items.map(n => n.id === id ? { ...n, read: true } : n),
      unread: Math.max(0, state.unread - (state.items.find(n => n.id === id && !n.read) ? 1 : 0)),
    }));
    try { await markNotifRead(id); } catch (err) { console.warn('notif markRead failed', err.message); }
  },

  // Mark every unread notification whose targetUrl matches as read.
  // Used when the user opens the chat the notification points to.
  markByTarget: async (targetUrl) => {
    set(state => {
      const matched = state.items.filter(n => n.targetUrl === targetUrl && !n.read);
      if (!matched.length) return state;
      return {
        items:  state.items.map(n => n.targetUrl === targetUrl ? { ...n, read: true } : n),
        unread: Math.max(0, state.unread - matched.length),
      };
    });
    try { await markNotifsByTarget(targetUrl); }
    catch (err) { console.warn('notif markByTarget failed', err.message); }
  },

  markAllRead: async () => {
    set(state => ({ items: state.items.map(n => ({ ...n, read: true })), unread: 0 }));
    try { await markAllNotifsRead(); } catch (err) { console.warn('notif markAllRead failed', err.message); }
  },

  clear: () => {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    set({ items: [], unread: 0 });
  },
}));
