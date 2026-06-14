import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setAuth: (user) => set({ user, isAuthenticated: true }),
      updateUser: (data) => set((s) => ({ user: { ...s.user, ...data } })),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'ppp-auth',
      partialize: (s) => ({
        isAuthenticated: s.isAuthenticated,
        // Exclude blockedUsers — it can be large and is fetched fresh via usersStore.sync()
        user: s.user ? { ...s.user, blockedUsers: undefined } : null,
      }),
    }
  )
);
