import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Result shape mirrors aptitudeStore for consistency
// {
//   id, takenAt,
//   config: { topicIds, topicLabels, areaIds, difficulty, numQuestions, timePerQuestionSec },
//   attempts: [{ questionId, topicId, topicLabel, areaId, difficulty,
//                selectedOption, correctOption, isCorrect, timedOut, timeTakenSec }],
//   totalQuestions, correctCount, wrongCount, timedOutCount, score, totalTimeSec
// }

export const useSubjectStore = create(
  persist(
    (set, get) => ({
      results: [],

      addResult: (payload) => {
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
          attempts:        payload.attempts,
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

      getBestScore: (topicIds) => {
        const key = [...topicIds].sort().join(',');
        const matching = get().results.filter(r =>
          [...(r.config?.topicIds ?? [])].sort().join(',') === key
        );
        if (!matching.length) return null;
        return Math.max(...matching.map(r => r.score));
      },

      getBestScoreByTopic: (topicId) => {
        const matching = get().results.filter(r =>
          r.config?.topicIds?.includes(topicId)
        );
        if (!matching.length) return null;
        return Math.max(...matching.map(r => r.score));
      },

      clearResults: () => set({ results: [] }),
    }),
    { name: 'ppp-subject-results' }
  )
);
