import { create } from 'zustand';
import {
  fetchUsers,
  fetchBlocked,
  blockUser as apiBlock,
  unblockUser as apiUnblock,
} from '../services/usersService';
import { useAuthStore } from './authStore';

const normalize = (u) => ({
  id:         u.id ?? u._id,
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
  loaded:  false,

  sync: async () => {
    if (!useAuthStore.getState().token) return;
    try {
      const [sen, peer, blk] = await Promise.all([
        fetchUsers('senior'),
        fetchUsers('peer'),
        fetchBlocked(),
      ]);
      set({
        seniors: sen.data.users.map(normalize),
        peers:   peer.data.users.map(normalize),
        blocked: blk.data.blocked.map(normalize),
        loaded:  true,
      });
    } catch (err) {
      console.warn('users: sync failed', err.message);
    }
  },

  block: async (userId) => {
    // optimistic remove from lists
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

  // Lookup helper for the chat / community avatars
  getById: (id) => {
    const lists = [get().seniors, get().peers, get().blocked];
    for (const l of lists) {
      const m = l.find(u => u.id === id);
      if (m) return m;
    }
    return null;
  },
}));
