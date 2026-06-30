import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  Layers3,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useAuthStore } from '../../store/authStore';
import { useCardAnimate } from '../../hooks/useCardAnimate';
import { fetchDashboard } from '../../services/dashboardService';
import { fetchScoreboard } from '../../services/usersService';
import { X, TrendingUp } from 'lucide-react';

const SKILL_META = {
  dsa: { label: 'DSA', color: 'from-indigo-500 to-violet-500' },
  aptitude: { label: 'Aptitude', color: 'from-amber-500 to-orange-500' },
  coreCS: { label: 'Core CS', color: 'from-sky-500 to-cyan-500' },
  oops: { label: 'OOPs', color: 'from-emerald-500 to-teal-500' },
  communication: { label: 'Communication', color: 'from-rose-500 to-pink-500' },
};

function formatDate(value) {
  if (!value) return 'Not set';
  return new Date(value).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatShortDate(value) {
  if (!value) return 'Never';
  return new Date(value).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
  });
}

function formatMinutes(value) {
  if (!value) return '0m';
  if (value >= 60) {
    const hours = Math.floor(value / 60);
    const mins = value % 60;
    return mins ? `${hours}h ${mins}m` : `${hours}h`;
  }
  return `${value}m`;
}

function scoreTone(score) {
  if (score >= 75) return 'text-emerald-500';
  if (score >= 55) return 'text-amber-500';
  return 'text-rose-500';
}

function toneClasses(tone) {
  if (tone === 'positive') return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-900/10 dark:text-emerald-300';
  if (tone === 'warning') return 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-300';
  return 'border-[#DCE3F2] bg-[#F7F9FF] text-[#334264] dark:border-[#272A38] dark:bg-[#13131f] dark:text-[#A6B0D0]';
}

function actionToneClasses(kind) {
  if (kind === 'success') return 'border-emerald-200 bg-emerald-50 dark:border-emerald-900/40 dark:bg-emerald-900/10';
  if (kind === 'warning') return 'border-amber-200 bg-amber-50 dark:border-amber-900/40 dark:bg-amber-900/10';
  return 'border-[#DCE3F2] bg-[#F7F9FF] dark:border-[#272A38] dark:bg-[#13131f]';
}

function WeeklyTrendChart({ points }) {
  const width = 340;
  const height = 180;
  const padX = 18;
  const top = 18;
  const bottom = 36;
  const barWidth = 24;
  const maxSessions = Math.max(1, ...points.map((point) => point.sessions || 0));
  const usableHeight = height - top - bottom;
  const step = (width - padX * 2) / Math.max(1, points.length);

  const linePath = points
    .map((point, index) => {
      const x = padX + step * index + (step / 2);
      const y = top + ((100 - (point.accuracy || 0)) / 100) * usableHeight;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44">
        <defs>
          <linearGradient id="sessionsFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {[0, 25, 50, 75, 100].map((tick) => {
          const y = top + ((100 - tick) / 100) * usableHeight;
          return (
            <g key={tick}>
              <line x1={padX} x2={width - padX} y1={y} y2={y} stroke="currentColor" strokeOpacity="0.08" />
              <text x={4} y={y + 4} fontSize="10" fill="currentColor" opacity="0.45">{tick}</text>
            </g>
          );
        })}

        {points.map((point, index) => {
          const x = padX + step * index + (step - barWidth) / 2;
          const barHeight = ((point.sessions || 0) / maxSessions) * usableHeight;
          const y = top + usableHeight - barHeight;
          return (
            <g key={point.date}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={Math.max(barHeight, 6)}
                rx="10"
                fill="url(#sessionsFill)"
              />
              <text x={x + barWidth / 2} y={height - 12} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.55">
                {point.label}
              </text>
            </g>
          );
        })}

        <path d={linePath} fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((point, index) => {
          const x = padX + step * index + (step / 2);
          const y = top + ((100 - (point.accuracy || 0)) / 100) * usableHeight;
          return <circle key={`${point.date}-dot`} cx={x} cy={y} r="4" fill="#f59e0b" />;
        })}
      </svg>

      <div className="flex flex-wrap gap-3 text-xs text-[#3d4468] dark:text-[#8890A8]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
          Sessions
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          Accuracy
        </span>
      </div>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <Card className="p-4">
      <div className={`mb-2 ${accent}`}><Icon size={19} /></div>
      <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{value}</div>
      <div className="text-xs font-medium text-[#1e2340] dark:text-[#9096B0]">{label}</div>
      <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-0.5">{sub}</div>
    </Card>
  );
}

function LoadingState() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] animate-pulse" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[480px] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] animate-pulse" />
        <div className="h-[480px] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] animate-pulse" />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const authUser = useAuthStore((state) => state.user);
  const animRef = useCardAnimate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [scoreboardOpen, setScoreboardOpen] = useState(false);
  const [scoreboard, setScoreboard] = useState([]);
  const [loadingScoreboard, setLoadingScoreboard] = useState(false);

  const openScoreboard = async () => {
    setScoreboardOpen(true);
    setLoadingScoreboard(true);
    try {
      const res = await fetchScoreboard();
      setScoreboard(res.data.users);
    } catch(err) {
      console.error(err);
    } finally {
      setLoadingScoreboard(false);
    }
  };

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetchDashboard();
        if (active) setDashboard(res.data);
      } catch (err) {
        if (active) setError(err.response?.data?.message || err.message || 'Failed to load dashboard.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <div ref={animRef}><LoadingState /></div>;
  }

  if (error) {
    return (
      <div className="space-y-4" ref={animRef}>
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Dashboard</h1>
          <p className="text-[#3d4468] dark:text-white text-sm mt-1">Track your progress, view recent activity, and manage your learning goals.</p>
        </div>
        <Card className="p-5 border border-rose-200 bg-rose-50 dark:border-rose-900/40 dark:bg-rose-900/10">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-rose-500 mt-0.5" size={18} />
            <div>
              <div className="font-semibold text-rose-700 dark:text-rose-300">Dashboard unavailable</div>
              <p className="text-sm text-rose-700/80 dark:text-rose-300/80 mt-1">{error}</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const user = dashboard?.user || {};
  const summary = dashboard?.summary || {};
  const moduleMetrics = dashboard?.moduleMetrics || [];
  const weakTopics = dashboard?.weakTopics || [];
  const actionItems = dashboard?.actionItems || [];
  const insights = dashboard?.insights || [];
  const weeklyTrend = dashboard?.weeklyTrend || [];
  const recentActivity = dashboard?.recentActivity || [];
  const xpActions = dashboard?.xpActions || [];
  const skillVector = user.skillVector || {};
  const firstName = (user.name || authUser?.name || 'Student').split(' ')[0];

  const skillBars = Object.entries(SKILL_META).map(([key, meta]) => ({
    key,
    ...meta,
    value: Math.round((skillVector[key] || 0) * 100),
  }));

  return (
    <div className="space-y-6" ref={animRef}>
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Good to see you, {firstName}</h1>
          <p className="text-[#3d4468] dark:text-white text-xs sm:text-sm mt-1">
            Track your progress, view recent activity, and manage your learning goals.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button 
            onClick={openScoreboard}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors text-xs sm:text-sm"
          >
            <Trophy size={14} />
            Scoreboard
          </button>
          <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 font-semibold text-xs sm:text-sm">
            <Flame size={14} />
            {user.streak || 0} day streak
          </div>
        </div>
      </div>

      {scoreboardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <Card className="w-full max-w-lg overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-5 py-4 border-b border-[#E2E6F0] dark:border-[#272A38] flex items-center justify-between bg-gradient-to-r from-indigo-50 to-white dark:from-[#1a1a2e] dark:to-[#13131f]">
              <div className="flex items-center gap-2 text-[#07090f] dark:text-[#F0F2FF]">
                <Trophy size={20} className="text-amber-500" />
                <h2 className="text-lg font-bold">XP Scoreboard</h2>
              </div>
              <button onClick={() => setScoreboardOpen(false)} className="text-[#8890A8] hover:text-[#07090f] dark:hover:text-[#F0F2FF]">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-0 overflow-y-auto flex-1">
              {loadingScoreboard ? (
                <div className="p-8 text-center text-[#8890A8] text-sm">Loading scoreboard...</div>
              ) : (
                <div className="divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
                  {scoreboard.map((u, i) => (
                    <div key={u.id} className={`px-5 py-3 flex items-center justify-between ${u.id === authUser?.id ? 'bg-indigo-50/50 dark:bg-indigo-900/10' : ''}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-6 text-center font-bold text-sm ${i === 0 ? 'text-amber-500' : i === 1 ? 'text-slate-400' : i === 2 ? 'text-amber-700' : 'text-[#8890A8]'}`}>
                          #{i + 1}
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                          {u.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">
                            {u.name} {u.id === authUser?.id && <span className="text-xs text-indigo-500 ml-1">(You)</span>}
                          </div>
                          <div className="text-xs text-[#8890A8]">{u.college || u.jobRole || 'Student'}</div>
                        </div>
                      </div>
                      <div className="font-bold text-[#07090f] dark:text-[#F0F2FF] flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-emerald-500" />
                        {u.xp || 0} XP
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      <Card className="p-5 overflow-hidden relative">
        <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_top_right,_rgba(79,70,229,0.14),_transparent_42%),radial-gradient(circle_at_bottom_left,_rgba(245,158,11,0.12),_transparent_36%)]" />
        <div className="relative grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-indigo-500 dark:text-indigo-300 font-semibold">
              <Sparkles size={13} />
              Live dashboard
            </div>
            <div className="flex flex-wrap items-end gap-4">
              <div>
                <div className={`text-5xl font-bold ${scoreTone(summary.readinessScore || 0)}`}>{summary.readinessScore || 0}%</div>
                <div className="text-sm text-[#3d4468] dark:text-[#8890A8] mt-1">Placement readiness based on your real saved sessions</div>
              </div>
              <div className="rounded-2xl bg-white/70 dark:bg-white/5 border border-white/70 dark:border-white/10 px-4 py-3">
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">XP</div>
                <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{user.xp || 0}</div>
                <div className="text-[11px] text-[#3d4468] dark:text-[#8890A8]">
                  {summary.xpToNextMilestone > 0 ? `${summary.xpToNextMilestone} XP to next milestone` : 'Top milestone reached'}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {insights.map((insight) => (
                <div key={insight.id} className={`rounded-2xl border px-4 py-3 text-sm leading-relaxed ${toneClasses(insight.tone)}`}>
                  {insight.text}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
            <SummaryCard
              icon={Target}
              label="Today"
              value={`${summary.todaySessions || 0} sessions`}
              sub={`${summary.todayMinutes || 0} min logged`}
              accent="text-indigo-500"
            />
            <SummaryCard
              icon={CheckCircle2}
              label="Accuracy"
              value={`${summary.overallAccuracy || 0}%`}
              sub={`${summary.totalQuestions || 0} questions tracked`}
              accent="text-emerald-500"
            />
            <SummaryCard
              icon={Layers3}
              label="Coverage"
              value={`${summary.modulesStarted || 0}/${summary.moduleCount || 0}`}
              sub="modules started"
              accent="text-sky-500"
            />
            <SummaryCard
              icon={Clock3}
              label="Practice Time"
              value={formatMinutes(summary.totalMinutes || 0)}
              sub={`${summary.totalSessions || 0} saved sessions`}
              accent="text-amber-500"
            />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Action Plan</h2>
                <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">Generated from real usage, weak areas, and today&apos;s activity</p>
              </div>
              <Badge variant="accent">{actionItems.length} next steps</Badge>
            </div>
            <div className="space-y-3">
              {actionItems.map((item) => (
                <div key={item.id} className={`rounded-2xl border p-4 flex items-center justify-between gap-4 ${actionToneClasses(item.kind)}`}>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${item.done ? 'bg-emerald-500' : item.kind === 'warning' ? 'bg-amber-500' : 'bg-indigo-500'}`} />
                      <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{item.title}</div>
                    </div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">{item.detail}</div>
                  </div>
                  <Link
                    to={item.route}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/20 transition-colors"
                  >
                    Open
                    <ArrowRight size={13} />
                  </Link>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Weekly Consistency</h2>
                <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">Bars show sessions per day. The line shows daily accuracy.</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{summary.todayMinutes || 0}m</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">logged today</div>
              </div>
            </div>
            <WeeklyTrendChart points={weeklyTrend} />
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Module Progress</h2>
                <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">Every module below uses your saved backend results only.</p>
              </div>
              <Badge variant="info">{summary.avgScore || 0}% average</Badge>
            </div>
            <div className="space-y-4">
              {moduleMetrics.map((module) => (
                <div key={module.id} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div>
                      <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{module.label}</div>
                      <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">
                        {module.sessions} sessions · {module.questions} questions · best {module.bestScore}%
                      </div>
                    </div>
                    <Link
                      to={module.route}
                      className="text-xs font-semibold text-indigo-600 dark:text-indigo-300 hover:underline"
                    >
                      Practice
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-center">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#1e2340] dark:text-[#9096B0]">Average score</span>
                        <span className={`font-semibold ${scoreTone(module.avgScore)}`}>{module.avgScore}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${
                            module.id === 'subject' ? 'from-indigo-500 to-violet-500'
                              : module.id === 'aptitude' ? 'from-amber-500 to-orange-500'
                                : 'from-rose-500 to-pink-500'
                          }`}
                          style={{ width: `${module.avgScore}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">
                      Last active: {formatShortDate(module.lastTakenAt)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Skill Readiness</h2>
              <span className="text-2xl font-bold gradient-text">{summary.readinessScore || 0}%</span>
            </div>
            <div className="space-y-3">
              {skillBars.map((skill) => (
                <div key={skill.key}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#1e2340] dark:text-[#9096B0]">{skill.label}</span>
                    <span className="font-medium text-[#07090f] dark:text-[#F0F2FF]">{skill.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${skill.color}`} style={{ width: `${skill.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Weak Topics</h2>
              <Badge variant={weakTopics.length ? 'warning' : 'success'}>
                {weakTopics.length ? `${weakTopics.length} tracked` : 'No risk'}
              </Badge>
            </div>
            <div className="space-y-3">
              {weakTopics.length === 0 && (
                <div className="text-sm text-[#3d4468] dark:text-[#8890A8]">
                  Keep practicing. Weak-topic detection becomes useful after a few repeated attempts.
                </div>
              )}
              {weakTopics.map((topic) => (
                <div key={topic.key} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{topic.label}</div>
                      <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">
                        {topic.module} · {topic.attempts} attempts · {topic.avgTimeSec}s avg time
                      </div>
                    </div>
                    <div className={`text-sm font-bold ${scoreTone(topic.accuracy)}`}>{topic.accuracy}%</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Recent Activity</h2>
              <Activity size={16} className="text-indigo-500" />
            </div>
            <div className="space-y-3">
              {recentActivity.length === 0 && (
                <div className="text-sm text-[#3d4468] dark:text-[#8890A8]">
                  No saved sessions yet. Your first real attempt will start filling this timeline.
                </div>
              )}
              {recentActivity.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{item.label}</div>
                      <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">
                        {item.correctCount}/{item.totalQuestions} correct · {formatMinutes(Math.round((item.totalTimeSec || 0) / 60))}
                      </div>
                      {item.topicLabels?.length > 0 && (
                        <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1 truncate">
                          {item.topicLabels.slice(0, 2).join(', ')}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold ${scoreTone(item.score)}`}>{item.score}%</div>
                      <div className="text-[11px] text-[#3d4468] dark:text-[#8890A8] mt-1">{formatShortDate(item.takenAt)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3 flex items-center gap-2">
              <Zap size={15} className="text-amber-500" />
              Earn XP
            </h2>
            <div className="space-y-2">
              {xpActions.map((action) => (
                <div key={action.id} className="flex items-center justify-between text-xs">
                  <span className="text-[#1e2340] dark:text-[#9096B0]">{action.label}</span>
                  <span className="font-bold text-amber-500">+{action.xp}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3">Target Snapshot</h2>
            <div className="space-y-3 text-sm text-[#1e2340] dark:text-[#c8cce0]">
              <div className="flex items-start gap-3">
                <CalendarDays size={16} className="text-indigo-500 mt-0.5" />
                <div>
                  <div className="font-medium">Target date</div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">{formatDate(user.targetDate)}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award size={16} className="text-amber-500 mt-0.5" />
                <div>
                  <div className="font-medium">Target companies</div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">
                    {user.targetCompanies?.length ? user.targetCompanies.join(', ') : 'No companies selected yet'}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Trophy size={16} className="text-emerald-500 mt-0.5" />
                <div>
                  <div className="font-medium">Daily study goal</div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">{user.dailyHours || 0} hour(s) planned</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
