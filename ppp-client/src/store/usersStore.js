import { create } from 'zustand';
import {
  fetchUsers,
  fetchBlocked,
  blockUser as apiBlock,
  unblockUser as apiUnblock,
  unblockMany as apiUnblockMany,
} from '../services/usersService';
import { useAuthStore } from './authStore';

// Accepts either a server user object (with _id) or a card shape.
const normalize = (u) => ({
  id:         u.id ?? u._id?.toString?.() ?? u._id,
  name:       u.name,
  college:    u.college,
  branch:     u.branch,
  isSenior:   u.isSenior,
  isVerified: u.isVerified,
  company:    u.company,
  jobRole:    u.jobRole,
  gradYear:   u.gradYear,
  bio:        u.bio,
  xp:         u.xp || 0,
});

export const useUsersStore = create((set, get) => ({
  seniors: [],
  peers:   [],
  blocked: [],
  // byId is the single source of truth for any user we've seen — fed by sync()
  // and also by ingest() when a conversation/message participant comes back from
  // the server. This is what fixes "Unknown" peers.
  byId:    {},
  loaded:  false,

  sync: async () => {
    if (!useAuthStore.getState().isAuthenticated) return;
    try {
      const [sen, peer, blk] = await Promise.all([
        fetchUsers('senior'),
        fetchUsers('peer'),
        fetchBlocked(),
      ]);
      const seniors = sen.data.users.map(normalize);
      const peers   = peer.data.users.map(normalize);
      const blocked = blk.data.blocked.map(normalize);

      // Build byId index from everyone we know about, plus the current user.
      const byId = { ...get().byId };
      [...seniors, ...peers, ...blocked].forEach(u => { byId[u.id] = u; });
      const me = useAuthStore.getState().user;
      if (me?.id) byId[me.id] = normalize(me);

      set({ seniors, peers, blocked, byId, loaded: true });
    } catch (err) {
      console.warn('users: sync failed', err.message);
    }
  },

  // Drop a populated user (or list) into the cache. Safe to call repeatedly.
  ingest: (users) => {
    const list = Array.isArray(users) ? users : [users];
    if (!list.length) return;
    set(state => {
      const byId = { ...state.byId };
      list.forEach(u => {
        if (!u) return;
        const n = normalize(u);
        if (n.id) byId[n.id] = n;
      });
      return { byId };
    });
  },

  block: async (userId) => {
    set(state => ({
      seniors: state.seniors.filter(u => u.id !== userId),
      peers:   state.peers.filter(u => u.id !== userId),
    }));
    try {
      await apiBlock(userId);
      await get().sync();
    } catch (err) {
      console.warn('users: block failed', err.message);
      await get().sync();
    }
  },

  unblockMany: async (userIds) => {
    if (!userIds.length) return;
    const set_ = new Set(userIds);
    set(state => ({ blocked: state.blocked.filter(u => !set_.has(u.id)) }));
    try {
      await apiUnblockMany(userIds);
      await get().sync();
    } catch (err) {
      console.warn('users: unblockMany failed', err.message);
      await get().sync();
    }
  },

  unblock: async (userId) => {
    set(state => ({ blocked: state.blocked.filter(u => u.id !== userId) }));
    try {
      await apiUnblock(userId);
      await get().sync();
    } catch (err) {
      console.warn('users: unblock failed', err.message);
      await get().sync();
    }
  },

  getById: (id) => {
    if (!id) return null;
    return get().byId[id] || null;
  },
}));
