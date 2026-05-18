import { useState } from 'react';

export default function InterviewTestResult({ answers, config, savedResult, onRetake, onGoHome }) {
  const [reviewTab, setReviewTab] = useState('wrong');

  const correct  = answers.filter(a => a.isCorrect).length;
  const total    = answers.length;
  const score    = Math.round((correct / total) * 100);
  const timedOut = answers.filter(a => a.timedOut).length;
  const wrong    = answers.filter(a => !a.isCorrect && !a.timedOut).length;

  const reviewAnswers = reviewTab === 'wrong'
    ? answers.filter(a => !a.isCorrect)
    : answers;

  const grade =
    score >= 80 ? { label: 'Excellent', color: 'emerald', icon: '🏆' } :
    score >= 60 ? { label: 'Good',      color: 'indigo',  icon: '👍' } :
    score >= 40 ? { label: 'Average',   color: 'amber',   icon: '📈' } :
                  { label: 'Needs Work',color: 'red',     icon: '💪' };

  const gradeColors = {
    emerald: 'from-emerald-500 to-teal-600',
    indigo:  'from-indigo-500 to-purple-600',
    amber:   'from-amber-500 to-orange-600',
    red:     'from-red-500 to-rose-600',
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">

      {/* Score card */}
      <div className="rounded-2xl overflow-hidden border border-[#E2E6F0] dark:border-[#272A38]">
        <div className={`bg-gradient-to-br ${gradeColors[grade.color]} p-8 text-center text-white`}>
          <div className="text-5xl mb-2">{grade.icon}</div>
          <div className="text-6xl font-black mb-1">{score}%</div>
          <div className="text-xl font-semibold opacity-90">{grade.label}</div>
          <div className="text-sm opacity-75 mt-1">{correct} out of {total} correct</div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#E2E6F0] dark:divide-[#272A38]
                        bg-white dark:bg-[#13131f]">
          <StatBlock label="Correct" value={correct} color="emerald" />
          <StatBlock label="Wrong"   value={wrong}   color="red" />
          <StatBlock label="Skipped" value={timedOut} color="amber" />
        </div>
      </div>

      {/* Test info */}
      <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4
                      bg-[#F8F9FF] dark:bg-[#13131f]">
        <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide mb-3">Test Details</div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#3d4468] dark:text-[#8890A8]">
          <span>Difficulty: <strong className="text-[#1e2340] dark:text-[#c8cce0]">{config.difficulty}</strong></span>
          <span>Questions: <strong className="text-[#1e2340] dark:text-[#c8cce0]">{total}</strong></span>
          <span>Time/Q: <strong className="text-[#1e2340] dark:text-[#c8cce0]">{config.timePerQ}s</strong></span>
          {savedResult && <span className="text-emerald-500">✓ Score saved</span>}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onRetake}
          className="flex-1 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 transition-opacity"
        >
          Retake Test
        </button>
        <button
          onClick={onGoHome}
          className="flex-1 py-2.5 rounded-xl font-semibold text-sm border border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors"
        >
          Back to Interview Prep
        </button>
      </div>

      {/* Answer review */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Answer Review</h3>
          <div className="flex gap-1 p-1 rounded-xl bg-[#F0F2FF] dark:bg-[#1a1a2e]">
            {['wrong', 'all'].map(tab => (
              <button key={tab}
                onClick={() => setReviewTab(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  reviewTab === tab
                    ? 'bg-white dark:bg-[#272A38] text-[#07090f] dark:text-[#F0F2FF] shadow-sm'
                    : 'text-[#3d4468] dark:text-[#8890A8]'
                }`}
              >
                {tab === 'wrong' ? `Wrong (${answers.filter(a => !a.isCorrect).length})` : `All (${total})`}
              </button>
            ))}
          </div>
        </div>

        {reviewAnswers.length === 0 ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 text-center">
            <div className="text-2xl mb-2">🎯</div>
            <div className="text-sm font-semibold text-emerald-500">All answers correct!</div>
          </div>
        ) : (
          <div className="space-y-3">
            {reviewAnswers.map((ans, i) => (
              <ReviewCard key={ans.questionId + i} ans={ans} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatBlock({ label, value, color }) {
  const textColor =
    color === 'emerald' ? 'text-emerald-600 dark:text-emerald-400' :
    color === 'red'     ? 'text-red-600 dark:text-red-400' :
                          'text-amber-600 dark:text-amber-400';
  return (
    <div className="py-4 text-center">
      <div className={`text-2xl font-black ${textColor}`}>{value}</div>
      <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{label}</div>
    </div>
  );
}

function ReviewCard({ ans }) {
  const isFillup = ans.type === 'fillup';

  return (
    <div className={`rounded-2xl border p-4 space-y-3 ${
      ans.isCorrect
        ? 'border-emerald-500/30 bg-emerald-500/5'
        : ans.timedOut
        ? 'border-amber-500/30 bg-amber-500/5'
        : 'border-red-500/30 bg-red-500/5'
    }`}>
      {/* Topic tag + type badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium
                        bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#3d4468] dark:text-[#8890A8]">
          {ans.areaId?.replace(/_/g, ' ')} · {ans.topicId?.replace(/_/g, ' ')}
        </span>
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
          isFillup
            ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
            : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
        }`}>
          {isFillup ? '✏️ Fill-in' : '🔘 MCQ'}
        </span>
      </div>

      <div className="flex items-start gap-2">
        <span className={`text-sm font-bold flex-shrink-0 ${
          ans.isCorrect ? 'text-emerald-500' : ans.timedOut ? 'text-amber-500' : 'text-red-500'
        }`}>
          {ans.isCorrect ? '✓' : ans.timedOut ? '⏰' : '✗'}
        </span>
        <p className="text-sm text-[#07090f] dark:text-[#e0e4f0] font-medium">{ans.question}</p>
      </div>

      {/* MCQ options */}
      {!isFillup && (
        <div className="space-y-1">
          {(ans.options ?? []).map((opt, i) => {
            const isCorrect  = i.toString() === ans.correctOption?.toString();
            const isSelected = ans.selectedOption !== null && i === ans.selectedOption;
            return (
              <div key={i}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm ${
                  isCorrect
                    ? 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
                    : isSelected && !isCorrect
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                    : 'text-[#3d4468] dark:text-[#8890A8]'
                }`}
              >
                <span className="font-bold">{String.fromCharCode(65 + i)}.</span>
                {opt}
                {isCorrect  && <span className="ml-auto text-xs font-semibold">✓ Correct</span>}
                {isSelected && !isCorrect && <span className="ml-auto text-xs font-semibold">Your answer</span>}
              </div>
            );
          })}
        </div>
      )}

      {/* Fillup answer display */}
      {isFillup && (
        <div className="space-y-1.5">
          {ans.timedOut ? (
            <div className="px-3 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-sm">
              ⏰ Time ran out — no answer given
            </div>
          ) : (
            <div className={`px-3 py-1.5 rounded-lg text-sm ${
              ans.isCorrect
                ? 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
                : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
            }`}>
              Your answer: <strong>{ans.selectedOption || '(empty)'}</strong>
              {!ans.isCorrect && <span className="ml-auto float-right text-xs font-semibold">✗ Wrong</span>}
            </div>
          )}
          {!ans.isCorrect && (
            <div className="px-3 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-sm">
              Correct answer: <strong>{ans.correctOption}</strong>
              <span className="ml-auto float-right text-xs font-semibold">✓ Correct</span>
            </div>
          )}
        </div>
      )}

      <div className="rounded-lg bg-indigo-50 dark:bg-[#0d1520] border border-indigo-200 dark:border-indigo-500/20 p-3">
        <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1">Explanation</div>
        <p className="text-xs text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{ans.explanation}</p>
      </div>
    </div>
  );
}
