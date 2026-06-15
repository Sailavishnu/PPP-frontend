import { useState } from 'react';
import { APTITUDE_AREAS } from '../../data/aptitude/topics';
import { getQuestionsByTopicsAndDifficulty } from '../../data/aptitude/questions';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];
const QUESTION_COUNTS = [5, 10, 15, 20];
const TIME_OPTIONS = [30, 45, 60]; // seconds per question

export default function TestConfig({ preSelectedTopics = [], onStartTest, onBack }) {
  const [selectedTopics, setSelectedTopics] = useState(preSelectedTopics);
  const [difficulty, setDifficulty] = useState('All');
  const [numQuestions, setNumQuestions] = useState(10);
  const [timePerQ, setTimePerQ] = useState(60);

  const toggleTopic = (topicId) => {
    setSelectedTopics(prev =>
      prev.includes(topicId) ? prev.filter(t => t !== topicId) : [...prev, topicId]
    );
  };

  const availableCount = getQuestionsByTopicsAndDifficulty(selectedTopics, difficulty).length;
  const canStart = selectedTopics.length > 0 && availableCount >= Math.min(numQuestions, 5);

  const handleStart = () => {
    if (!canStart) return;
    onStartTest({ selectedTopics, difficulty, numQuestions: Math.min(numQuestions, availableCount), timePerQ });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">

      {/* Back button */}
      <button onClick={onBack}
        className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors text-[#3d4468] dark:text-[#8890A8]">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
        </svg>
      </button>

      {/* Area containers with spacing */}
      {APTITUDE_AREAS.map(area => (
        <div key={area.id} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
          <div className={`flex items-center justify-between px-5 py-3 bg-gradient-to-r ${area.color}`}>
            <div className="flex items-center gap-2">
              <span className="text-lg">{area.icon}</span>
              <span className="text-white font-semibold text-sm">{area.label}</span>
            </div>
            <button
              onClick={() => {
                const ids = area.topics.map(t => t.id);
                const allSelected = ids.every(id => selectedTopics.includes(id));
                setSelectedTopics(prev =>
                  allSelected ? prev.filter(id => !ids.includes(id)) : [...new Set([...prev, ...ids])]
                );
              }}
              className="text-white/80 hover:text-white text-xs font-medium transition-colors"
            >
              {area.topics.every(t => selectedTopics.includes(t.id)) ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          <div className="p-3 flex flex-wrap gap-2 bg-white dark:bg-[#0d0d1a]">
            {area.topics.map(topic => {
              const sel = selectedTopics.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  onClick={() => toggleTopic(topic.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    sel
                      ? 'bg-indigo-500 text-white border-indigo-500 shadow-sm shadow-indigo-500/30'
                      : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400'
                  }`}
                >
                  <span>{topic.icon}</span>
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Options container */}
      <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-5 space-y-5">

        {/* Difficulty */}
        <div>
          <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide mb-3">Difficulty</div>
          <div className="flex gap-2 flex-wrap">
            {DIFFICULTIES.map(d => (
              <button key={d} onClick={() => setDifficulty(d)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  difficulty === d
                    ? diffActiveClass(d)
                    : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400'
                }`}>
                {d === 'All' ? '🎯 All' : d === 'Easy' ? '🟢 Easy' : d === 'Medium' ? '🟡 Medium' : '🔴 Hard'}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Questions */}
        <div>
          <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide mb-3">Number of Questions</div>
          <div className="flex gap-2 flex-wrap">
            {QUESTION_COUNTS.map(n => (
              <button key={n} onClick={() => setNumQuestions(n)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  numQuestions === n
                    ? 'bg-indigo-500 text-white border-indigo-500'
                    : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400'
                }`}>
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Time per Question */}
        <div>
          <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide mb-3">Time per Question</div>
          <div className="flex gap-2 flex-wrap">
            {TIME_OPTIONS.map(t => (
              <button key={t} onClick={() => setTimePerQ(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  timePerQ === t
                    ? 'bg-indigo-500 text-white border-indigo-500'
                    : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400'
                }`}>
                {t}s
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary + Start */}
      <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] p-5 flex items-center justify-between gap-4 flex-wrap">
        <div className="text-sm text-[#3d4468] dark:text-[#8890A8]">
          {canStart
            ? <><strong className="text-[#07090f] dark:text-[#F0F2FF]">{selectedTopics.length}</strong> topic{selectedTopics.length > 1 ? 's' : ''} · <strong className="text-[#07090f] dark:text-[#F0F2FF]">{Math.min(numQuestions, availableCount)}</strong> questions · <strong className="text-[#07090f] dark:text-[#F0F2FF]">{timePerQ}s</strong> per question</>
            : 'Select at least one topic to start'}
        </div>
        <div className="flex gap-3">
          <button onClick={onBack}
            className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
            Cancel
          </button>
          <button
            onClick={() => canStart && handleStart()}
            disabled={!canStart}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              canStart
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 shadow-lg shadow-indigo-500/25'
                : 'bg-[#E2E6F0] dark:bg-[#1e1e2e] text-[#9095b0] cursor-not-allowed'
            }`}>
            Start Test →
          </button>
        </div>
      </div>
    </div>
  );
}

function diffActiveClass(d) {
  if (d === 'Easy') return 'bg-emerald-500 text-white border-emerald-500';
  if (d === 'Medium') return 'bg-amber-500 text-white border-amber-500';
  if (d === 'Hard') return 'bg-red-500 text-white border-red-500';
  return 'bg-indigo-500 text-white border-indigo-500';
}
