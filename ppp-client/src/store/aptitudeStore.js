import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ── Result shape (mirrors AptitudeResult MongoDB schema) ────────────────────
// {
//   id, takenAt,
//   config: { topicIds, topicLabels, areaIds, difficulty, numQuestions, timePerQuestionSec },
//   attempts: [{ questionId, topicId, topicLabel, areaId, difficulty, selectedOption,
//                correctOption, isCorrect, timedOut, timeTakenSec }],
//   totalQuestions, correctCount, wrongCount, timedOutCount, score, totalTimeSec
// }
//
// BACKEND MIGRATION (when server is ready):
//   1. Remove the persist() wrapper
//   2. In addResult(), call: await api.post('/api/aptitude/results', payload)
//   3. In getResults(), call: await api.get('/api/aptitude/results')
//   4. Pass userId from authStore — the server adds it from req.user

export const useAptitudeStore = create(
  persist(
    (set, get) => ({
      results: [],

      addResult: (payload) => {
        // payload comes from Aptitude.jsx handleTestComplete()
        const result = {
          id: Date.now().toString(),
          takenAt: new Date().toISOString(),
          config: {
            topicIds:           payload.config.selectedTopics,
            topicLabels:        payload.config.topicLabels ?? [],
            areaIds:            payload.config.areaIds ?? [],
            difficulty:         payload.config.difficulty,
            numQuestions:       payload.config.numQuestions,
            timePerQuestionSec: payload.config.timePerQ,
          },
          attempts: payload.attempts,          // full per-question array
          totalQuestions:  payload.totalQuestions,
          correctCount:    payload.correctCount,
          wrongCount:      payload.wrongCount,
          timedOutCount:   payload.timedOutCount,
          score:           payload.score,
          totalTimeSec:    payload.totalTimeSec,
        };
        set(state => ({ results: [result, ...state.results] }));
        return result;
      },

      getResults: () => get().results,

      // Best score for an exact topic-set match
      getBestScore: (topicIds) => {
        const key = [...topicIds].sort().join(',');
        const matching = get().results.filter(r =>
          [...(r.config?.topicIds ?? [])].sort().join(',') === key
        );
        if (!matching.length) return null;
        return Math.max(...matching.map(r => r.score));
      },

      // Best score per individual topic (for card badges)
      getBestScoreByTopic: (topicId) => {
        const matching = get().results.filter(r =>
          r.config?.topicIds?.includes(topicId)
        );
        if (!matching.length) return null;
        return Math.max(...matching.map(r => r.score));
      },

      clearResults: () => set({ results: [] }),
    }),
    { name: 'ppp-aptitude-results' }
  )
);
