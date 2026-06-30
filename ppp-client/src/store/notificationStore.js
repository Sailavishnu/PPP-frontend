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

  receiveNotification: (rawNotif) => {
    const notif = normalize(rawNotif);
    set(state => {
      // dedupe
      if (state.items.some(n => n.id === notif.id)) return state;
      return {
        items: [notif, ...state.items].slice(0, 50),
        unread: state.unread + 1,
      };
    });
  },

  // Socket replaces polling
  startPolling: () => {},
  stopPolling: () => {},

  markRead: async (id) => {
    set(state => ({
      items: state.items.filter(n => n.id !== id),
      unread: Math.max(0, state.unread - 1),
    }));
    try { await markNotifRead(id); } catch (err) { console.warn('notif markRead failed', err.message); }
  },

  // Mark every unread notification whose targetUrl matches as read.
  // Used when the user opens the chat the notification points to.
  markByTarget: async (targetUrl) => {
    set(state => {
      const matched = state.items.filter(n => n.targetUrl === targetUrl);
      if (!matched.length) return state;
      return {
        items:  state.items.filter(n => n.targetUrl !== targetUrl),
        unread: Math.max(0, state.unread - matched.length),
      };
    });
    try { await markNotifsByTarget(targetUrl); }
    catch (err) { console.warn('notif markByTarget failed', err.message); }
  },

  markAllRead: async () => {
    set(state => ({ items: [], unread: 0 }));
    try { await markAllNotifsRead(); } catch (err) { console.warn('notif markAllRead failed', err.message); }
  },

  clear: () => {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    set({ items: [], unread: 0 });
  },
}));
