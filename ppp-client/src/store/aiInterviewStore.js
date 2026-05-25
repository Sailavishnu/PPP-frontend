import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { saveTestResult, fetchTestResults } from '../services/testResultService';
import { useAuthStore } from './authStore';

export const useAIInterviewStore = create(
  persist(
    (set) => ({
      results: [],

      addResult: async (payload) => {
        const result = {
          id: Date.now().toString(),
          takenAt: new Date().toISOString(),
          config: payload.config,
          attempts: payload.attempts,
          totalQuestions: payload.totalQuestions,
          correctCount: payload.correctCount,
          wrongCount: payload.wrongCount,
          timedOutCount: payload.timedOutCount,
          score: payload.score,
          totalTimeSec: payload.totalTimeSec,
        };

        set((state) => ({ results: [result, ...state.results] }));

        if (useAuthStore.getState().isAuthenticated) {
          try {
            const res = await saveTestResult('ai_interview', { ...result, config: result.config });
            const dbId = res.data.result._id;
            set((state) => ({
              results: state.results.map((r) => (r.id === result.id ? { ...r, id: dbId } : r)),
            }));
            const xpEarned = res.data.xpEarned || 0;
            if (xpEarned) {
              const me = useAuthStore.getState().user;
              if (me) useAuthStore.getState().updateUser({ xp: (me.xp || 0) + xpEarned });
            }
            return { ...result, id: dbId };
          } catch (err) {
            console.warn('ai_interview: failed to save to DB, keeping local copy', err.message);
          }
        }

        return result;
      },

      syncFromDB: async () => {
        if (!useAuthStore.getState().isAuthenticated) return;
        try {
          const res = await fetchTestResults('ai_interview');
          const dbResults = res.data.results.map((r) => ({
            id: r._id,
            takenAt: r.takenAt,
            config: r.config,
            attempts: r.attempts ?? [],
            totalQuestions: r.totalQuestions,
            correctCount: r.correctCount,
            wrongCount: r.wrongCount,
            timedOutCount: r.timedOutCount,
            score: r.score,
            totalTimeSec: r.totalTimeSec,
          }));
          set({ results: dbResults });
        } catch (err) {
          console.warn('ai_interview: DB sync failed, using local cache', err.message);
        }
      },

      clearResults: () => set({ results: [] }),
    }),
    { name: 'ppp-ai-interview-results' }
  )
);
