import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { saveTestResult, fetchTestResults } from '../services/testResultService';
import { useAuthStore } from './authStore';

export const useAptitudeStore = create(
  persist(
    (set, get) => ({
      results: [],

      // Saves to DB if logged in; always updates local cache.
      addResult: async (payload) => {
        const result = {
          id:     Date.now().toString(),
          takenAt: new Date().toISOString(),
          config: {
            topicIds:           payload.config.selectedTopics,
            topicLabels:        payload.config.topicLabels ?? [],
            areaIds:            payload.config.areaIds ?? [],
            difficulty:         payload.config.difficulty,
            numQuestions:       payload.config.numQuestions,
            timePerQuestionSec: payload.config.timePerQ,
          },
          attempts:       payload.attempts,
          totalQuestions: payload.totalQuestions,
          correctCount:   payload.correctCount,
          wrongCount:     payload.wrongCount,
          timedOutCount:  payload.timedOutCount,
          score:          payload.score,
          totalTimeSec:   payload.totalTimeSec,
        };

        set(state => ({ results: [result, ...state.results] }));

        if (useAuthStore.getState().isAuthenticated) {
          try {
            const res = await saveTestResult('aptitude', { ...result, config: result.config });
            const dbId = res.data.result._id;
            set(state => ({
              results: state.results.map(r => r.id === result.id ? { ...r, id: dbId } : r),
            }));
            // Bump XP locally so UI updates without a refetch
            const xpEarned = res.data.xpEarned || 0;
            if (xpEarned) {
              const me = useAuthStore.getState().user;
              if (me) useAuthStore.getState().updateUser({ xp: (me.xp || 0) + xpEarned });
            }
            return { ...result, id: dbId };
          } catch (err) {
            console.warn('aptitude: failed to save to DB, keeping local copy', err.message);
          }
        }

        return result;
      },

      // Sync results from DB (call on app mount / page open)
      syncFromDB: async () => {
        if (!useAuthStore.getState().isAuthenticated) return;
        try {
          const res = await fetchTestResults('aptitude');
          const dbResults = res.data.results.map(r => ({
            id:             r._id,
            takenAt:        r.takenAt,
            config:         r.config,
            attempts:       r.attempts ?? [],
            totalQuestions: r.totalQuestions,
            correctCount:   r.correctCount,
            wrongCount:     r.wrongCount,
            timedOutCount:  r.timedOutCount,
            score:          r.score,
            totalTimeSec:   r.totalTimeSec,
          }));
          set({ results: dbResults });
        } catch (err) {
          console.warn('aptitude: DB sync failed, using local cache', err.message);
        }
      },

      getResults: () => get().results,

      getBestScore: (topicIds) => {
        const key = [...topicIds].sort().join(',');
        const matching = get().results.filter(r =>
          [...(r.config?.topicIds ?? [])].sort().join(',') === key
        );
        if (!matching.length) return null;
        return Math.max(...matching.map(r => r.score));
      },

      getBestScoreByTopic: (topicId) => {
        const matching = get().results.filter(r => r.config?.topicIds?.includes(topicId));
        if (!matching.length) return null;
        return Math.max(...matching.map(r => r.score));
      },

      clearResults: () => set({ results: [] }),
    }),
    { name: 'ppp-aptitude-results' }
  )
);
