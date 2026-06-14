import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { updateProfile } from '../services/authService';
import { useAuthStore } from './authStore';

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

// Fire-and-forget save to backend; doesn't block UI.
function persistThemeToBackend(theme) {
  if (!useAuthStore.getState().isAuthenticated) return;
  updateProfile({ theme })
    .then(res => {
      useAuthStore.getState().updateUser({ theme: res.data.user?.theme || theme });
    })
    .catch(err =>
      console.warn('ui: failed to save theme to DB', err.message)
    );
}

export const useUIStore = create(
  persist(
    (set, get) => ({
      theme: 'light',
      sidebarOpen: false,

      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
        persistThemeToBackend(theme);
      },

      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        set({ theme: next });
        persistThemeToBackend(next);
      },

      // Pull saved prefs from server on login/app-mount
      syncFromDB: async () => {
        if (!useAuthStore.getState().isAuthenticated) return;
        try {
          const dbTheme = useAuthStore.getState().user?.theme;
          if (dbTheme && dbTheme !== get().theme) {
            applyTheme(dbTheme);
            set({ theme: dbTheme });
          }
        } catch (err) {
          console.warn('ui: prefs sync failed', err.message);
        }
      },

      openSidebar:  () => set({ sidebarOpen: true }),
      closeSidebar: () => set({ sidebarOpen: false }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    }),
    {
      name: 'ppp-ui',
      partialize: (s) => ({ theme: s.theme }),
      onRehydrateStorage: () => (state, error) => {
        if (!error && state) {
          applyTheme(state.theme);
        }
      },
    }
  )
);

// Apply theme on first script evaluation (before React mounts)
// so there's no flash of wrong theme.
try {
  const saved = JSON.parse(localStorage.getItem('ppp-ui') || '{}');
  if (saved?.state?.theme) applyTheme(saved.state.theme);
} catch (_) {}
