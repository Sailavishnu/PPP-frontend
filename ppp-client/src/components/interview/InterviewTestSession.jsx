import { useState, useEffect, useRef, useCallback } from 'react';
import { shuffleInterviewQuestions, getInterviewQuestionsByTopicsAndDifficulty } from '../../data/interview/questions';

export default function InterviewTestSession({ config, onComplete }) {
  const { selectedTopics, difficulty, numQuestions, timePerQ } = config;

  const [questions] = useState(() => {
    const pool = getInterviewQuestionsByTopicsAndDifficulty(selectedTopics, difficulty);
    return shuffleInterviewQuestions(pool).slice(0, numQuestions);
  });

  const [current,   setCurrent]   = useState(0);
  const [selected,  setSelected]  = useState(null);   // MCQ: index | fillup: null
  const [fillInput, setFillInput] = useState('');      // fillup typed answer
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft,  setTimeLeft]  = useState(timePerQ);
  const [answers,   setAnswers]   = useState([]);
  const timerRef         = useRef(null);
  const questionStartRef = useRef(Date.now());

  const q = questions[current];
  const isFillup = q?.type === 'fillup';
  const progress = (current / questions.length) * 100;

  const handleSubmitAnswer = useCallback((chosenIndex, typedAnswer) => {
    if (submitted) return;
    clearInterval(timerRef.current);
    const timeTakenSec = Math.round((Date.now() - questionStartRef.current) / 1000);
    const timedOut = chosenIndex === null && !typedAnswer;

    let isCorrect = false;
    if (!timedOut) {
      if (isFillup) {
        isCorrect = typedAnswer.trim().toLowerCase() === q.correct.trim().toLowerCase();
      } else {
        isCorrect = chosenIndex !== null && chosenIndex.toString() === q.correct.toString();
      }
    }

    setSelected(chosenIndex);
    setSubmitted(true);
    setAnswers(prev => [...prev, {
      questionId:     q.id,
      topicId:        q.topicId,
      areaId:         q.areaId,
      difficulty:     q.difficulty,
      type:           q.type,
      selectedOption: isFillup ? typedAnswer : chosenIndex,
      correctOption:  q.correct,
      isCorrect,
      timedOut,
      timeTakenSec,
      question:       q.question,
      options:        q.options,
      explanation:    q.explanation,
    }]);
  }, [submitted, q, isFillup]);

  useEffect(() => { questionStartRef.current = Date.now(); }, [current]);

  useEffect(() => {
    setTimeLeft(timePerQ);
    setSelected(null);
    setFillInput('');
    setSubmitted(false);
    if (!q) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleSubmitAnswer(null, '');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [current, q?.id]);

  const handleNext = () => {
    if (current + 1 >= questions.length) onComplete(answers);
    else setCurrent(c => c + 1);
  };

  if (!q) return null;

  const timerPct   = (timeLeft / timePerQ) * 100;
  const timerColor = timerPct > 50 ? 'bg-emerald-500' : timerPct > 25 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-12">

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#3d4468] dark:text-[#8890A8]">
          <span>Question {current + 1} of {questions.length}</span>
          <DiffBadge diff={q.difficulty} />
        </div>
        <div className="h-1.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all"
               style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Timer */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#3d4468] dark:text-[#8890A8]">Time remaining</span>
          <span className={`font-mono font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-[#3d4468] dark:text-[#8890A8]'}`}>{timeLeft}s</span>
        </div>
        <div className="h-1 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
          <div className={`h-full rounded-full transition-all ${timerColor}`} style={{ width: `${timerPct}%` }} />
        </div>
      </div>

      {/* Question card */}
      <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] p-6 space-y-5">

        {/* Type + topic tag */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
            isFillup
              ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
              : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
          }`}>
            {isFillup ? '✏️ Fill in the Blank' : '🔘 MCQ'}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#3d4468] dark:text-[#8890A8]">
            {q.areaId.replace(/_/g, ' ')} · {q.topicId.replace(/_/g, ' ')}
          </span>
        </div>

        <div className="text-base font-medium text-[#07090f] dark:text-[#F0F2FF] leading-relaxed">
          {q.question}
        </div>

        {/* MCQ options */}
        {!isFillup && (
          <div className="space-y-2.5">
            {q.options.map((opt, i) => {
              let cls = 'border-[#E2E6F0] dark:border-[#272A38] hover:border-indigo-400 dark:hover:border-indigo-500 cursor-pointer';
              if (submitted) {
                if (i.toString() === q.correct.toString())
                  cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 cursor-default';
                else if (selected !== null && i === selected)
                  cls = 'border-red-500 bg-red-50 dark:bg-red-900/20 cursor-default';
                else
                  cls = 'border-[#E2E6F0] dark:border-[#272A38] opacity-50 cursor-default';
              } else if (selected === i) {
                cls = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 cursor-pointer';
              }
              return (
                <button key={i}
                  onClick={() => !submitted && setSelected(i)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${cls}`}>
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0
                    ${submitted && i.toString() === q.correct.toString() ? 'bg-emerald-500 text-white' :
                      submitted && selected !== null && i === selected ? 'bg-red-500 text-white' :
                      selected === i ? 'bg-indigo-500 text-white' : 'border-2 border-current'}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-sm text-[#1e2340] dark:text-[#c8cce0]">{opt}</span>
                  {submitted && i.toString() === q.correct.toString() && (
                    <svg className="w-5 h-5 text-emerald-500 ml-auto flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  )}
                  {submitted && selected !== null && i === selected && i.toString() !== q.correct.toString() && (
                    <svg className="w-5 h-5 text-red-500 ml-auto flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Fill in the blank input */}
        {isFillup && (
          <div className="space-y-3">
            <input
              type="text"
              value={fillInput}
              onChange={e => !submitted && setFillInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !submitted && fillInput.trim() && handleSubmitAnswer(null, fillInput)}
              placeholder="Type your answer here…"
              disabled={submitted}
              className={`w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none
                ${submitted
                  ? fillInput.trim().toLowerCase() === q.correct.trim().toLowerCase()
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                    : 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                  : 'border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#0d0d1a] text-[#07090f] dark:text-[#F0F2FF] focus:border-indigo-500'
                }`}
            />
            {submitted && (
              <div className={`flex items-center gap-2 text-sm font-semibold ${
                fillInput.trim().toLowerCase() === q.correct.trim().toLowerCase()
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {fillInput.trim().toLowerCase() === q.correct.trim().toLowerCase()
                  ? '✓ Correct!'
                  : `✗ Answer: ${q.correct}`}
              </div>
            )}
          </div>
        )}

        {/* Explanation */}
        {submitted && (
          <div className="rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-[#0d1520] p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className={`text-sm font-bold ${
                answers[answers.length - 1]?.isCorrect
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : answers[answers.length - 1]?.timedOut
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {answers[answers.length - 1]?.timedOut ? '⏰ Time up!' :
                 answers[answers.length - 1]?.isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </span>
            </div>
            <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide">Explanation</div>
            <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{q.explanation}</p>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3 pt-1">
          {!submitted ? (
            <button
              onClick={() => {
                if (isFillup) { if (fillInput.trim()) handleSubmitAnswer(null, fillInput); }
                else { handleSubmitAnswer(selected, ''); }
              }}
              disabled={isFillup ? !fillInput.trim() : selected === null}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                (isFillup ? fillInput.trim() : selected !== null)
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90'
                  : 'bg-[#E2E6F0] dark:bg-[#1e1e2e] text-[#9095b0] dark:text-[#6b7080] cursor-not-allowed'
              }`}>
              Submit Answer
            </button>
          ) : (
            <button onClick={handleNext}
              className="flex-1 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 transition-opacity">
              {current + 1 >= questions.length ? 'See Results →' : 'Next Question →'}
            </button>
          )}
        </div>
      </div>

      {/* Mini score tracker */}
      <div className="flex items-center gap-1 flex-wrap">
        {questions.map((_, i) => {
          const ans = answers[i];
          return (
            <div key={i}
              className={`w-6 h-6 rounded-md text-xs flex items-center justify-center font-bold ${
                i === current ? 'bg-indigo-500 text-white' :
                !ans ? 'bg-[#E2E6F0] dark:bg-[#272A38] text-[#3d4468] dark:text-[#8890A8]' :
                ans.isCorrect ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/40' :
                ans.timedOut  ? 'bg-amber-500/20 text-amber-500 border border-amber-500/40' :
                'bg-red-500/20 text-red-500 border border-red-500/40'
              }`}>
              {i + 1}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DiffBadge({ diff }) {
  const cls = diff === 'Easy' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30' :
              diff === 'Hard' ? 'text-red-500 bg-red-500/10 border-red-500/30' :
                                'text-amber-500 bg-amber-500/10 border-amber-500/30';
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${cls}`}>{diff}</span>;
}
