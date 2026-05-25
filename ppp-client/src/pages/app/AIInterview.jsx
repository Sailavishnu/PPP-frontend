import { useState, useRef, useEffect, useCallback } from 'react';
import { startInterview, sendAnswer } from '../../lib/groq';
import { MOCK_COMPANIES } from '../../data/mockData';
import { useAIInterviewStore } from '../../store/aiInterviewStore';

const MODES = [
  { id: 'HR',         label: 'HR',         icon: '🤝', desc: 'Strengths, goals, situational, culture fit' },
  { id: 'Technical',  label: 'Technical',  icon: '💻', desc: 'DSA, CS fundamentals, project deep-dives' },
  { id: 'Managerial', label: 'Managerial', icon: '🎯', desc: 'Leadership, conflict, decision-making' },
];

const MAX_QUESTIONS    = 7;
const ANSWER_TIME_SECS = 120;   // 2 min per question
const DAILY_LIMIT      = 10;
const STORAGE_KEY      = 'ppp_ai_interview_usage';

// ── Daily limit helpers ───────────────────────────────────────────────────────

function getUsage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { date: '', count: 0 };
    return JSON.parse(raw);
  } catch { return { date: '', count: 0 }; }
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getSessionsLeft() {
  const usage = getUsage();
  if (usage.date !== todayStr()) return DAILY_LIMIT;
  return Math.max(0, DAILY_LIMIT - usage.count);
}

function incrementUsage() {
  const today = todayStr();
  const usage  = getUsage();
  const count  = usage.date === today ? usage.count + 1 : 1;
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: today, count }));
}

// ── Utility ───────────────────────────────────────────────────────────────────

function avg(scores) {
  const vals = Object.values(scores);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

function fmtTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function ScoreBadge({ label, value }) {
  const color = value >= 7 ? 'text-emerald-500' : value >= 5 ? 'text-amber-500' : 'text-red-500';
  return (
    <div className="flex flex-col items-center gap-1">
      <span className={`text-2xl font-bold ${color}`}>
        {value}<span className="text-sm font-normal text-[#8890A8]">/10</span>
      </span>
      <span className="text-xs text-[#3d4468] dark:text-[#8890A8] uppercase tracking-wide">{label}</span>
    </div>
  );
}

// ── ModeSelect ────────────────────────────────────────────────────────────────

function ModeSelect({ onStart }) {
  const [mode, setMode]       = useState(null);
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const sessionsLeft          = getSessionsLeft();

  async function handleStart() {
    if (!mode || sessionsLeft === 0) return;
    setLoading(true);
    setError('');
    try {
      const data = await startInterview(mode, company || null);
      incrementUsage();
      onStart({ mode, company: company || null, firstQuestion: data.nextQuestion });
    } catch (e) {
      setError(`Error: ${e?.message || e}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">

      {/* Daily limit banner */}
      <div className={`rounded-2xl border p-4 flex items-center justify-between
        ${sessionsLeft === 0
          ? 'border-red-300 dark:border-red-800/50 bg-red-50 dark:bg-red-900/10'
          : sessionsLeft <= 3
          ? 'border-amber-300 dark:border-amber-800/50 bg-amber-50 dark:bg-amber-900/10'
          : 'border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f]'}`}>
        <div>
          <div className={`text-sm font-semibold ${sessionsLeft === 0 ? 'text-red-600 dark:text-red-400' : 'text-[#07090f] dark:text-[#F0F2FF]'}`}>
            {sessionsLeft === 0 ? 'Daily limit reached' : `${sessionsLeft} sessions left today`}
          </div>
          <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-0.5">
            {sessionsLeft === 0 ? 'Resets at midnight' : `${DAILY_LIMIT} sessions per day`}
          </div>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: DAILY_LIMIT }).map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${
              i < DAILY_LIMIT - sessionsLeft
                ? 'bg-indigo-500'
                : 'bg-[#E2E6F0] dark:bg-[#272A38]'
            }`} />
          ))}
        </div>
      </div>

      {/* Mode pick */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-[#3d4468] dark:text-[#8890A8] uppercase tracking-wide">Interview Type</p>
        {MODES.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all
              ${mode === m.id
                ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                : 'border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] hover:border-indigo-300'}`}>
            <span className="text-2xl">{m.icon}</span>
            <div>
              <div className="font-semibold text-[#07090f] dark:text-[#F0F2FF] text-sm">{m.label}</div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-0.5">{m.desc}</div>
            </div>
            {mode === m.id && (
              <span className="ml-auto w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs">✓</span>
            )}
          </button>
        ))}
      </div>

      {/* Company pick */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-[#3d4468] dark:text-[#8890A8] uppercase tracking-wide">
          Target Company <span className="normal-case font-normal">(optional)</span>
        </p>
        <select value={company} onChange={e => setCompany(e.target.value)}
          className="w-full rounded-xl border border-[#E2E6F0] dark:border-[#272A38]
                     bg-[#F8F9FF] dark:bg-[#13131f] text-[#07090f] dark:text-[#F0F2FF]
                     text-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="">No specific company</option>
          {MOCK_COMPANIES.map(c => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Timer info */}
      <div className="rounded-xl bg-[#F0F2FF] dark:bg-[#0d1520] border border-indigo-200 dark:border-indigo-500/20 p-3 flex items-center gap-3">
        <span className="text-lg">⏱</span>
        <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">
          Each question has a <span className="font-semibold text-indigo-600 dark:text-indigo-400">2-minute timer</span>. Answer before time runs out or your answer is auto-submitted.
        </p>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 p-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      <button onClick={handleStart} disabled={!mode || loading || sessionsLeft === 0}
        className="w-full py-3.5 rounded-2xl font-semibold text-white text-sm transition-all
                   bg-gradient-to-r from-indigo-600 to-purple-600
                   hover:from-indigo-500 hover:to-purple-500
                   disabled:opacity-40 disabled:cursor-not-allowed
                   shadow-lg shadow-indigo-500/20">
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Starting interview...
          </span>
        ) : sessionsLeft === 0 ? 'No sessions left today' : 'Start Interview →'}
      </button>
    </div>
  );
}

// ── AnswerTimer ───────────────────────────────────────────────────────────────

function AnswerTimer({ onTimeUp, paused }) {
  const [secs, setSecs] = useState(ANSWER_TIME_SECS);

  useEffect(() => {
    setSecs(ANSWER_TIME_SECS);
  }, [paused]); // reset when new question appears (paused flips false)

  useEffect(() => {
    if (paused) return;
    if (secs <= 0) { onTimeUp(); return; }
    const id = setTimeout(() => setSecs(s => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secs, paused, onTimeUp]);

  const pct     = (secs / ANSWER_TIME_SECS) * 100;
  const urgent  = secs <= 30;
  const warning = secs <= 60;
  const barColor = urgent ? 'bg-red-500' : warning ? 'bg-amber-500' : 'bg-indigo-500';
  const textColor = urgent ? 'text-red-500' : warning ? 'text-amber-500' : 'text-indigo-500';

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">Time remaining</span>
        <span className={`text-sm font-bold font-mono ${textColor} ${urgent ? 'animate-pulse' : ''}`}>
          {fmtTime(secs)}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-1000 ${barColor}`}
          style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ── InterviewSession ──────────────────────────────────────────────────────────

function InterviewSession({ config, onFinish }) {
  const { mode, company, firstQuestion } = config;

  const [turns, setTurns]     = useState([{ question: firstQuestion, answer: null, scores: null, feedback: null }]);
  const [answer, setAnswer]   = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const bottomRef             = useRef(null);

  const currentQ = turns.length - 1;
  const answered = turns.filter(t => t.answer !== null).length;
  const waitingForAnswer = !loading && turns[currentQ]?.answer === null;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [turns, loading]);

  const handleSubmit = useCallback(async (forcedAnswer) => {
    const text = (forcedAnswer ?? answer).trim();
    if (loading) return;
    setLoading(true);
    setError('');
    setAnswer('');

    const submitText = text || '(No answer — time ran out)';

    try {
      const data = await sendAnswer(turns, submitText, mode, company);

      setTurns(prev => {
        const updated = [...prev];
        updated[currentQ] = { ...updated[currentQ], answer: submitText, scores: data.scores, feedback: data.feedback };
        if (data.nextQuestion && updated.length < MAX_QUESTIONS) {
          updated.push({ question: data.nextQuestion, answer: null, scores: null, feedback: null });
        }
        return updated;
      });

      if (!data.nextQuestion || turns.length >= MAX_QUESTIONS) {
        setTimeout(() => {
          setTurns(prev => {
            onFinish({ mode, company, turns: prev });
            return prev;
          });
        }, 1500);
      }
    } catch (e) {
      setError(`Error: ${e?.message || e}`);
      if (!forcedAnswer) setAnswer(text);
    } finally {
      setLoading(false);
    }
  }, [answer, loading, turns, currentQ, mode, company, onFinish]);

  const handleTimeUp = useCallback(() => {
    handleSubmit('');
  }, [handleSubmit]);

  return (
    <div className="max-w-2xl mx-auto space-y-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
            {mode}
          </span>
          {company && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#3d4468] dark:text-[#8890A8]">
              {company}
            </span>
          )}
        </div>
        <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">
          {answered} / {MAX_QUESTIONS} answered
        </span>
      </div>

      {/* Session progress bar */}
      <div className="h-1.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
          style={{ width: `${(answered / MAX_QUESTIONS) * 100}%` }} />
      </div>

      {/* Turns */}
      <div className="space-y-4">
        {turns.map((turn, i) => (
          <div key={i} className="space-y-3">
            {/* Question bubble */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600
                              flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                AI
              </div>
              <div className="rounded-2xl rounded-tl-none bg-[#F8F9FF] dark:bg-[#13131f]
                              border border-[#E2E6F0] dark:border-[#272A38] p-4 text-sm
                              text-[#1e2340] dark:text-[#c8cce0] leading-relaxed flex-1">
                {turn.question}
              </div>
            </div>

            {/* Answer bubble */}
            {turn.answer && (
              <div className="flex items-start gap-3 justify-end">
                <div className={`rounded-2xl rounded-tr-none p-4 text-sm leading-relaxed max-w-[85%]
                  ${turn.answer === '(No answer — time ran out)'
                    ? 'bg-red-500/80 text-white italic'
                    : 'bg-indigo-600 text-white'}`}>
                  {turn.answer}
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-200 dark:bg-indigo-800
                                flex items-center justify-center text-indigo-700 dark:text-indigo-300
                                text-xs font-bold flex-shrink-0 mt-0.5">
                  You
                </div>
              </div>
            )}

          </div>
        ))}

        {/* Loading indicator */}
        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600
                            flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              AI
            </div>
            <div className="rounded-2xl rounded-tl-none bg-[#F8F9FF] dark:bg-[#13131f]
                            border border-[#E2E6F0] dark:border-[#272A38] p-4">
              <div className="flex gap-1.5 items-center">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 p-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Timer + Input area */}
      {waitingForAnswer && (
        <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-4 space-y-3">
          <AnswerTimer onTimeUp={handleTimeUp} paused={!waitingForAnswer} />
          <textarea
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit(); }}
            rows={4}
            placeholder="Type your answer here… (Ctrl+Enter to submit)"
            className="w-full bg-transparent text-sm text-[#1e2340] dark:text-[#c8cce0]
                       placeholder:text-[#8890A8] resize-none focus:outline-none"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#8890A8]">{answer.length} chars</span>
            <button onClick={() => handleSubmit()} disabled={!answer.trim()}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500
                         disabled:opacity-40 disabled:cursor-not-allowed
                         text-white text-sm font-semibold transition-colors">
              Submit →
            </button>
          </div>
        </div>
      )}

      {/* End early */}
      {answered >= 3 && turns[currentQ]?.answer !== null && !loading && (
        <button onClick={() => onFinish({ mode, company, turns })}
          className="w-full py-3 rounded-2xl border border-indigo-300 dark:border-indigo-700
                     text-indigo-600 dark:text-indigo-400 text-sm font-semibold
                     hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
          End Session & See Results
        </button>
      )}
    </div>
  );
}

// ── SessionResult ─────────────────────────────────────────────────────────────

function SessionResult({ result, onRestart }) {
  const { mode, company, turns } = result;
  const answered = turns.filter(t => t.scores !== null);

  const avgScores = answered.length > 0 ? {
    content:    Math.round(answered.reduce((s, t) => s + t.scores.content, 0)    / answered.length),
    clarity:    Math.round(answered.reduce((s, t) => s + t.scores.clarity, 0)    / answered.length),
    confidence: Math.round(answered.reduce((s, t) => s + t.scores.confidence, 0) / answered.length),
  } : null;

  const overall      = avgScores ? avg(avgScores) : 0;
  const overallColor = overall >= 7 ? 'text-emerald-500' : overall >= 5 ? 'text-amber-500' : 'text-red-500';
  const sessionsLeft = getSessionsLeft();

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      {/* Overall score */}
      <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38]
                      bg-gradient-to-br from-indigo-50 to-purple-50
                      dark:from-indigo-900/10 dark:to-purple-900/10 p-8 text-center space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wide text-[#8890A8]">Overall Score</div>
        <div className={`text-6xl font-bold ${overallColor}`}>
          {overall}<span className="text-2xl text-[#8890A8] font-normal">/10</span>
        </div>
        <div className="text-sm text-[#3d4468] dark:text-[#8890A8]">
          {mode} Interview{company ? ` · ${company}` : ''} · {answered.length} questions answered
        </div>
        {avgScores && (
          <div className="flex items-center justify-center gap-8 pt-2">
            <ScoreBadge label="Content"    value={avgScores.content} />
            <ScoreBadge label="Clarity"    value={avgScores.clarity} />
            <ScoreBadge label="Confidence" value={avgScores.confidence} />
          </div>
        )}
      </div>

      {/* Sessions left */}
      <div className="rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-3 flex items-center justify-between">
        <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">Sessions remaining today</span>
        <span className={`text-sm font-bold ${sessionsLeft <= 2 ? 'text-amber-500' : 'text-indigo-500'}`}>
          {sessionsLeft} / {DAILY_LIMIT}
        </span>
      </div>

      {/* Per-question breakdown */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[#3d4468] dark:text-[#8890A8]">Question Breakdown</h3>
        {turns.map((turn, i) => (
          <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38]
                                  bg-[#F8F9FF] dark:bg-[#13131f] p-4 space-y-3">
            <div className="flex items-start gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/40
                               text-indigo-600 dark:text-indigo-400 text-xs font-bold
                               flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              <p className="text-sm font-medium text-[#1e2340] dark:text-[#e0e4f0] leading-snug">{turn.question}</p>
            </div>
            {turn.answer ? (
              <>
                <p className="text-sm text-[#3d4468] dark:text-[#8890A8] pl-8 leading-relaxed italic">{turn.answer}</p>
                {turn.scores && (
                  <div className="pl-8 space-y-2">
                    <div className="flex gap-4">
                      {Object.entries(turn.scores).map(([k, v]) => (
                        <span key={k} className="text-xs">
                          <span className="text-[#8890A8] capitalize">{k}: </span>
                          <span className={`font-bold ${v >= 7 ? 'text-emerald-500' : v >= 5 ? 'text-amber-500' : 'text-red-500'}`}>{v}/10</span>
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-[#3d4468] dark:text-[#8890A8] leading-relaxed">{turn.feedback}</p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-xs text-[#8890A8] pl-8 italic">Not answered</p>
            )}
          </div>
        ))}
      </div>

      <button onClick={onRestart} disabled={sessionsLeft === 0}
        className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600
                   text-white text-sm font-semibold hover:from-indigo-500 hover:to-purple-500
                   disabled:opacity-40 disabled:cursor-not-allowed transition-all">
        {sessionsLeft === 0 ? 'No sessions left today — come back tomorrow' : 'Start New Interview'}
      </button>
    </div>
  );
}

// ── AIInterview (main) ────────────────────────────────────────────────────────

export default function AIInterview() {
  const [view, setView]     = useState('setup');
  const [config, setConfig] = useState(null);
  const [result, setResult] = useState(null);
  const addResult = useAIInterviewStore((state) => state.addResult);

  function handleStart(cfg) {
    setConfig(cfg);
    setView('session');
  }

  async function handleFinish(res) {
    const answeredTurns = (res.turns || []).filter((turn) => turn.scores);
    if (answeredTurns.length > 0) {
      const attempts = answeredTurns.map((turn, index) => {
        const turnScore = Math.round(
          ((turn.scores.content || 0) + (turn.scores.clarity || 0) + (turn.scores.confidence || 0)) / 3
        );
        const timedOut = turn.answer === '(No answer â€” time ran out)';
        return {
          questionId: `${res.mode || 'ai'}_${index + 1}`,
          topicId: `ai_${String(res.mode || 'general').toLowerCase()}`,
          topicLabel: `${res.mode} AI Interview`,
          areaId: res.company || '',
          difficulty: 'Medium',
          type: 'fillup',
          selectedOption: turn.answer || '',
          correctOption: 'Strong structured answer',
          isCorrect: turnScore >= 7,
          timedOut,
          aiScores: turn.scores,
          feedback: turn.feedback || '',
          prompt: turn.question || '',
        };
      });

      const correctCount = attempts.filter((attempt) => attempt.isCorrect).length;
      const timedOutCount = attempts.filter((attempt) => attempt.timedOut).length;
      const totalQuestions = attempts.length;
      const wrongCount = Math.max(0, totalQuestions - correctCount - timedOutCount);
      const overallScore = Math.round(
        answeredTurns.reduce((sum, turn) => (
          sum + (((turn.scores.content || 0) + (turn.scores.clarity || 0) + (turn.scores.confidence || 0)) / 3) * 10
        ), 0) / answeredTurns.length
      );

      await addResult({
        config: {
          topicIds: [`ai_${String(res.mode || 'general').toLowerCase()}`],
          topicLabels: [`${res.mode} AI Interview`],
          areaIds: res.company ? [res.company] : [],
          difficulty: 'All',
          numQuestions: totalQuestions,
          timePerQuestionSec: 120,
          mode: res.mode,
          company: res.company || '',
        },
        attempts,
        totalQuestions,
        correctCount,
        wrongCount,
        timedOutCount,
        score: overallScore,
        totalTimeSec: totalQuestions * 120,
      });
    }

    setResult(res);
    setView('result');
  }

  function handleRestart() {
    setConfig(null);
    setResult(null);
    setView('setup');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">AI Interview</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">
          Practice with an AI interviewer and review your scores after the session ends
        </p>
      </div>

      {view === 'setup'   && <ModeSelect onStart={handleStart} />}
      {view === 'session' && <InterviewSession config={config} onFinish={handleFinish} />}
      {view === 'result'  && <SessionResult result={result} onRestart={handleRestart} />}
    </div>
  );
}
