import { create } from 'zustand';
import { persist } from 'zustand/middleware';

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

export const useUIStore = create(
  persist(
    (set, get) => ({
      theme: 'light',
      sidebarOpen: false,

      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },

      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        set({ theme: next });
      },

      openSidebar: () => set({ sidebarOpen: true }),
      closeSidebar: () => set({ sidebarOpen: false }),
    }),
    {
      name: 'ppp-ui',
      partialize: (s) => ({ theme: s.theme }),
      // Called after state is rehydrated from localStorage
      onRehydrateStorage: () => (state, error) => {
        if (!error && state) {
          applyTheme(state.theme);
        }
      },
    }
  )
);

// Also apply on first script evaluation (before React mounts)
// so there's no flash of wrong theme
try {
  const saved = JSON.parse(localStorage.getItem('ppp-ui') || '{}');
  if (saved?.state?.theme) applyTheme(saved.state.theme);
} catch (_) {}
