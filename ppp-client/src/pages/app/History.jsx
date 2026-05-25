import { useEffect, useMemo, useState } from 'react';
import { Activity, Bot, BookOpen, Clock3, Mic, Sigma, Sparkles, TrendingUp } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useAptitudeStore } from '../../store/aptitudeStore';
import { useSubjectStore } from '../../store/subjectStore';
import { useInterviewStore } from '../../store/interviewStore';
import { useAIInterviewStore } from '../../store/aiInterviewStore';

const FILTERS = [
  { id: 'all', label: 'All', icon: Activity },
  { id: 'subject', label: 'Subjects', icon: BookOpen },
  { id: 'aptitude', label: 'Aptitude', icon: Sigma },
  { id: 'interview', label: 'Interview Prep', icon: Mic },
  { id: 'ai_interview', label: 'AI Interview', icon: Bot },
];

const MODULE_META = {
  subject: { label: 'Subjects', accent: 'text-indigo-500' },
  aptitude: { label: 'Aptitude', accent: 'text-amber-500' },
  interview: { label: 'Interview Prep', accent: 'text-rose-500' },
  ai_interview: { label: 'AI Interview', accent: 'text-violet-500' },
};

function formatDate(value) {
  return new Date(value).toLocaleString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function formatMinutes(totalTimeSec) {
  const mins = Math.round((totalTimeSec || 0) / 60);
  if (!mins) return '0m';
  if (mins >= 60) {
    const hours = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem ? `${hours}h ${rem}m` : `${hours}h`;
  }
  return `${mins}m`;
}

function scoreTone(score) {
  if (score >= 75) return 'text-emerald-500';
  if (score >= 55) return 'text-amber-500';
  return 'text-rose-500';
}

function moduleBarColor(module) {
  if (module === 'subject') return 'from-indigo-500 to-violet-500';
  if (module === 'aptitude') return 'from-amber-500 to-orange-500';
  if (module === 'interview') return 'from-rose-500 to-pink-500';
  return 'from-violet-500 to-fuchsia-500';
}

function FilterButton({ filter, active, onClick }) {
  const Icon = filter.icon;
  return (
    <button
      onClick={() => onClick(filter.id)}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
        active
          ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/25'
          : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400 hover:text-indigo-500'
      }`}
    >
      <Icon size={14} />
      {filter.label}
    </button>
  );
}

export default function History() {
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const aptitudeResults = useAptitudeStore((state) => state.results);
  const subjectResults = useSubjectStore((state) => state.results);
  const interviewResults = useInterviewStore((state) => state.results);
  const aiInterviewResults = useAIInterviewStore((state) => state.results);
  const syncAptitude = useAptitudeStore((state) => state.syncFromDB);
  const syncSubject = useSubjectStore((state) => state.syncFromDB);
  const syncInterview = useInterviewStore((state) => state.syncFromDB);
  const syncAIInterview = useAIInterviewStore((state) => state.syncFromDB);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        await Promise.all([
          syncAptitude(),
          syncSubject(),
          syncInterview(),
          syncAIInterview(),
        ]);
      } catch (err) {
        console.warn('history: one or more module syncs failed', err?.message || err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [syncAIInterview, syncAptitude, syncInterview, syncSubject]);

  const allResults = useMemo(() => {
    const mapped = [
      ...subjectResults.map((result) => ({ ...result, _id: result.id, module: 'subject' })),
      ...aptitudeResults.map((result) => ({ ...result, _id: result.id, module: 'aptitude' })),
      ...interviewResults.map((result) => ({ ...result, _id: result.id, module: 'interview' })),
      ...aiInterviewResults.map((result) => ({ ...result, _id: result.id, module: 'ai_interview' })),
    ];

    return mapped.sort((a, b) => new Date(b.takenAt) - new Date(a.takenAt));
  }, [aiInterviewResults, aptitudeResults, interviewResults, subjectResults]);

  const results = useMemo(() => (
    filter === 'all' ? allResults : allResults.filter((result) => result.module === filter)
  ), [allResults, filter]);

  const summary = useMemo(() => {
    const totalSessions = results.length;
    const totalQuestions = results.reduce((sum, result) => sum + (result.totalQuestions || 0), 0);
    const avgScore = totalSessions
      ? Math.round(results.reduce((sum, result) => sum + (result.score || 0), 0) / totalSessions)
      : 0;
    return { totalSessions, totalQuestions, avgScore };
  }, [results]);

  const moduleSummary = useMemo(() => {
    const initial = {
      subject: { module: 'subject', sessions: 0, avgScore: 0 },
      aptitude: { module: 'aptitude', sessions: 0, avgScore: 0 },
      interview: { module: 'interview', sessions: 0, avgScore: 0 },
      ai_interview: { module: 'ai_interview', sessions: 0, avgScore: 0 },
    };

    for (const result of results) {
      if (!initial[result.module]) continue;
      initial[result.module].sessions += 1;
      initial[result.module].avgScore += result.score || 0;
    }

    return Object.values(initial)
      .map((item) => ({
        ...item,
        label: MODULE_META[item.module]?.label || item.module,
        avgScore: item.sessions ? Math.round(item.avgScore / item.sessions) : 0,
      }))
      .filter((item) => item.sessions > 0);
  }, [results]);

  const maxModuleSessions = Math.max(1, ...moduleSummary.map((item) => item.sessions));

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">History</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">
            Every saved subject, aptitude, interview prep, and AI interview result in one place.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F8F9FF] dark:bg-[#13131f] border border-[#E2E6F0] dark:border-[#272A38] text-sm font-semibold text-[#1e2340] dark:text-[#F0F2FF]">
          <Clock3 size={16} className="text-indigo-500" />
          {summary.totalSessions} saved sessions
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <FilterButton key={item.id} filter={item} active={filter === item.id} onClick={setFilter} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wide text-[#8890A8]">Sessions</div>
          <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mt-1">{summary.totalSessions}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wide text-[#8890A8]">Questions</div>
          <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mt-1">{summary.totalQuestions}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs uppercase tracking-wide text-[#8890A8]">Average Score</div>
          <div className={`text-2xl font-bold mt-1 ${scoreTone(summary.avgScore)}`}>{summary.avgScore}%</div>
        </Card>
      </div>

      {!loading && moduleSummary.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-4">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Module Split</h2>
                <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">How your saved sessions are distributed across modules.</p>
              </div>
              <Sparkles size={16} className="text-indigo-500" />
            </div>
            <div className="space-y-4">
              {moduleSummary.map((item) => (
                <div key={item.module}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#1e2340] dark:text-[#9096B0]">{item.label}</span>
                    <span className="font-medium text-[#07090f] dark:text-[#F0F2FF]">{item.sessions} sessions</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${moduleBarColor(item.module)}`}
                      style={{ width: `${(item.sessions / maxModuleSessions) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Performance Snapshot</h2>
                <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">Average score by module from stored attempts.</p>
              </div>
              <TrendingUp size={16} className="text-emerald-500" />
            </div>
            <div className="space-y-3">
              {moduleSummary.map((item) => (
                <div key={`${item.module}-score`} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{item.label}</div>
                      <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">{item.sessions} session{item.sessions > 1 ? 's' : ''}</div>
                    </div>
                    <div className={`text-xl font-bold ${scoreTone(item.avgScore)}`}>{item.avgScore}%</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 gap-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-28 rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] animate-pulse" />
          ))}
        </div>
      )}

      {!loading && (
        <div className="space-y-4">
          {results.length === 0 && (
            <Card className="p-6">
              <div className="text-sm text-[#3d4468] dark:text-[#8890A8]">
                No saved results yet for this filter.
              </div>
            </Card>
          )}

          {results.map((result) => {
            const meta = MODULE_META[result.module] || { label: result.module, accent: 'text-indigo-500' };
            const topicLabels = result.config?.topicLabels || [];
            const subtitle = result.module === 'ai_interview'
              ? [result.config?.mode, result.config?.company].filter(Boolean).join(' · ')
              : topicLabels.slice(0, 3).join(', ');

            return (
              <Card key={result._id} className="p-5">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-sm font-semibold ${meta.accent}`}>{meta.label}</span>
                      <Badge variant="info">{result.totalQuestions} questions</Badge>
                    </div>
                    <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] mt-2">
                      {subtitle || 'General session'}
                    </div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">
                      {formatDate(result.takenAt)} · {result.correctCount}/{result.totalQuestions} correct · {formatMinutes(result.totalTimeSec)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${scoreTone(result.score)}`}>{result.score}%</div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">session score</div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
