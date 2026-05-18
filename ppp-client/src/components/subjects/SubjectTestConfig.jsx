import { useState } from 'react';
import { SUBJECT_AREAS } from '../../data/subjects/topics';
import { getQuestionsByTopicsAndDifficulty } from '../../data/subjects/questions';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];
const QUESTION_COUNTS = [5, 10, 15, 20];
const TIME_OPTIONS = [30, 45, 60];

export default function SubjectTestConfig({ preSelectedTopics = [], onStartTest, onBack }) {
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
    <div className="max-w-3xl mx-auto space-y-7 pb-12">

      {/* Back */}
      <div className="flex items-center gap-3">
        <button onClick={onBack}
          className="p-2 rounded-xl hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
          <svg className="w-5 h-5 text-[#3d4468] dark:text-[#8890A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Configure Your Test</h2>
          <p className="text-sm text-[#3d4468] dark:text-[#8890A8]">Select topics, difficulty and length</p>
        </div>
      </div>

      {/* Topic Selection */}
      <Section label="Select Topics" hint="Pick topics across any subject — questions will be shuffled">
        {SUBJECT_AREAS.map(area => (
          <div key={area.id} className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-base">{area.icon}</span>
              <span className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{area.label}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {area.topics.map(topic => {
                const sel = selectedTopics.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    onClick={() => toggleTopic(topic.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                      sel
                        ? 'bg-indigo-500 text-white border-indigo-500 shadow-lg shadow-indigo-500/25'
                        : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400 hover:text-indigo-500'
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
        {selectedTopics.length > 0 && (
          <div className="mt-2 text-xs text-[#3d4468] dark:text-[#8890A8]">
            {selectedTopics.length} topic{selectedTopics.length > 1 ? 's' : ''} selected · {availableCount} questions available
          </div>
        )}
      </Section>

      {/* Difficulty */}
      <Section label="Difficulty" hint="Filter questions by difficulty level">
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map(d => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                difficulty === d
                  ? diffActiveClass(d)
                  : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400'
              }`}
            >
              {d === 'All' ? '🎯 All' : d === 'Easy' ? '🟢 Easy' : d === 'Medium' ? '🟡 Medium' : '🔴 Hard'}
            </button>
          ))}
        </div>
      </Section>

      {/* Number of Questions */}
      <Section label="Number of Questions" hint="How many questions in this test?">
        <div className="flex flex-wrap gap-2">
          {QUESTION_COUNTS.map(n => (
            <button
              key={n}
              onClick={() => setNumQuestions(n)}
              className={`w-14 h-14 rounded-2xl text-lg font-bold border transition-all ${
                numQuestions === n
                  ? 'bg-indigo-500 text-white border-indigo-500 shadow-lg shadow-indigo-500/25'
                  : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </Section>

      {/* Time per Question */}
      <Section label="Time per Question" hint="Maximum seconds allowed per question">
        <div className="flex flex-wrap gap-2">
          {TIME_OPTIONS.map(t => (
            <button
              key={t}
              onClick={() => setTimePerQ(t)}
              className={`px-5 py-2 rounded-xl text-sm font-medium border transition-all ${
                timePerQ === t
                  ? 'bg-amber-500 text-white border-amber-500 shadow-lg shadow-amber-500/25'
                  : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-amber-400'
              }`}
            >
              {t} sec
            </button>
          ))}
        </div>
      </Section>

      {/* Summary + Start */}
      {selectedTopics.length > 0 && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-5">
          <div className="text-sm font-semibold text-indigo-400 mb-3">Test Summary</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
            {[
              { label: 'Topics', value: selectedTopics.length },
              { label: 'Questions', value: Math.min(numQuestions, availableCount) },
              { label: 'Difficulty', value: difficulty },
              { label: 'Max Time', value: `${Math.round(Math.min(numQuestions, availableCount) * timePerQ / 60)} min` },
            ].map(item => (
              <div key={item.label} className="text-center">
                <div className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{item.value}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{item.label}</div>
              </div>
            ))}
          </div>
          <button
            onClick={handleStart}
            disabled={!canStart}
            className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
              canStart
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 shadow-lg shadow-indigo-500/30'
                : 'bg-[#E2E6F0] dark:bg-[#1e1e2e] text-[#9095b0] dark:text-[#6b7080] cursor-not-allowed'
            }`}
          >
            {canStart
              ? 'Start Test →'
              : availableCount < 5
              ? 'Not enough questions for selected filters'
              : 'Select at least one topic to start'}
          </button>
        </div>
      )}
    </div>
  );
}

function Section({ label, hint, children }) {
  return (
    <div>
      <div className="mb-3">
        <div className="text-base font-semibold text-[#07090f] dark:text-[#F0F2FF]">{label}</div>
        {hint && <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-0.5">{hint}</div>}
      </div>
      {children}
    </div>
  );
}

function diffActiveClass(d) {
  if (d === 'Easy')   return 'bg-emerald-500 text-white border-emerald-500';
  if (d === 'Medium') return 'bg-amber-500 text-white border-amber-500';
  if (d === 'Hard')   return 'bg-red-500 text-white border-red-500';
  return 'bg-indigo-500 text-white border-indigo-500';
}
