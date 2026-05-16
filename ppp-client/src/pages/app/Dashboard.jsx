import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import RankBadge from '../../components/common/RankBadge';
import { useAuthStore } from '../../store/authStore';
import { MOCK_SR_QUEUE, MOCK_DSA_PROBLEMS, MOCK_USER, XP_ACTIONS, getRank, getNextRank, xpProgress } from '../../data/mockData';
import { CheckCircle, Clock, BookOpen, Flame, Target, TrendingUp, Star, Zap } from 'lucide-react';
import { useCardAnimate } from '../../hooks/useCardAnimate';

const TODAY_TASKS = [
  { id: 1, type: 'learn', label: 'Read: Linked List reversal patterns', done: true, time: '20 min' },
  { id: 2, type: 'practice', label: 'Solve: Reverse Linked List (LC #206)', done: true, time: '15 min' },
  { id: 3, type: 'practice', label: 'Solve: LRU Cache (LC #146)', done: false, time: '25 min' },
  { id: 4, type: 'revise', label: 'Revise: Two Sum (SR due)', done: false, time: '5 min' },
  { id: 5, type: 'test', label: 'Mini-test: Stack & Queue (5 questions)', done: false, time: '10 min' },
];

const SKILL_BARS = [
  { label: 'DSA', value: 55, color: 'from-indigo-500 to-violet-600' },
  { label: 'Aptitude', value: 60, color: 'from-amber-500 to-orange-500' },
  { label: 'Core CS', value: 45, color: 'from-blue-500 to-cyan-500' },
  { label: 'OOPs', value: 50, color: 'from-emerald-500 to-teal-500' },
  { label: 'Communication', value: 65, color: 'from-pink-500 to-rose-500' },
];

const typeIcon = { learn: '📖', practice: '💻', revise: '🔄', test: '🧪' };
const typeBadge = { learn: 'info', practice: 'accent', revise: 'warning', test: 'success' };

export default function Dashboard() {
  const { user } = useAuthStore();
  const animRef = useCardAnimate();
  const xp = user?.xp ?? MOCK_USER.xp;
  const rank = getRank(xp);
  const next = getNextRank(xp);
  const pct = xpProgress(xp);
  const readiness = Math.round(SKILL_BARS.reduce((a, b) => a + b.value, 0) / SKILL_BARS.length);
  const doneToday = TODAY_TASKS.filter(t => t.done).length;

  return (
    <div className="space-y-6" ref={animRef}>
      {/* Greeting */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Good morning, {user?.name?.split(' ')[0] ?? 'Student'} 👋</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">Stage 2 · {47} days to target drive · You're on track</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 font-semibold">
          <Flame size={16} /> {user?.streak ?? 14} day streak
        </div>
      </div>

      {/* XP / Rank card */}
      <Card i={0} className="p-5 overflow-hidden relative">
        <div className="absolute inset-0 opacity-5" style={{ background: `radial-gradient(ellipse at 80% 50%, ${rank.color}, transparent 70%)` }}/>
        <div className="relative flex items-center gap-5 flex-wrap">
          <div className="text-5xl select-none">{rank.icon}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-lg font-bold" style={{ color: rank.color }}>{rank.label}</span>
              <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">rank</span>
            </div>
            <div className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-2">{rank.perks}</div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: rank.color }}/>
              </div>
              <span className="text-xs font-semibold text-[#1e2340] dark:text-[#9096B0] whitespace-nowrap">{xp} XP</span>
            </div>
            {next && <p className="text-[11px] text-[#3d4468] dark:text-[#8890A8] mt-1">{next.minXP - xp} XP to {next.icon} {next.label}</p>}
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{xp}</div>
            <div className="text-xs text-[#3d4468] dark:text-[#8890A8] flex items-center gap-1 justify-end"><Star size={10} fill="#FFD700" stroke="#FFD700"/> Total XP</div>
          </div>
        </div>
      </Card>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Target, label: 'Readiness', value: `${readiness}%`, sub: '+3% this week', color: 'text-indigo-500' },
          { icon: CheckCircle, label: 'Today', value: `${doneToday}/${TODAY_TASKS.length}`, sub: 'tasks done', color: 'text-emerald-500' },
          { icon: BookOpen, label: 'Solved', value: '42', sub: 'problems total', color: 'text-blue-500' },
          { icon: Clock, label: 'SR Queue', value: MOCK_SR_QUEUE.length.toString(), sub: 'due today', color: 'text-amber-500' },
        ].map((s, idx) => (
          <Card key={s.label} i={idx + 1} className="p-4">
            <div className={`${s.color} mb-2`}><s.icon size={20} /></div>
            <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{s.value}</div>
            <div className="text-xs font-medium text-[#1e2340] dark:text-[#9096B0]">{s.label}</div>
            <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-0.5">{s.sub}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Plan */}
        <div className="lg:col-span-2 space-y-4">
          <Card i={5} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Today's Plan</h2>
              <Badge variant="accent">{doneToday}/{TODAY_TASKS.length} done</Badge>
            </div>
            <div className="space-y-2">
              {TODAY_TASKS.map(task => (
                <div key={task.id} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${task.done ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/10 opacity-60' : 'border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0] dark:hover:border-[#363A50]'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${task.done ? 'bg-emerald-500 text-white' : 'bg-white/30 dark:bg-white/08 text-[#3d4468] dark:text-[#8890A8]'}`}>
                    {task.done ? '✓' : typeIcon[task.type]}
                  </div>
                  <span className={`flex-1 text-sm ${task.done ? 'line-through text-[#3d4468] dark:text-[#8890A8]' : 'text-[#07090f] dark:text-[#F0F2FF]'}`}>{task.label}</span>
                  <Badge variant={typeBadge[task.type]}>{task.time}</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* SR Queue */}
          {MOCK_SR_QUEUE.length > 0 && (
            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">🔄 Spaced Repetition Queue</h2>
                <Badge variant="warning">{MOCK_SR_QUEUE.length} due</Badge>
              </div>
              <div className="space-y-2">
                {MOCK_SR_QUEUE.map(p => (
                  <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0] dark:hover:border-[#363A50] transition-all">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">{p.title}</div>
                      <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{p.topic} · {p.difficulty}</div>
                    </div>
                    <Badge variant={p.dueIn === 'Today' ? 'danger' : 'warning'}>{p.dueIn}</Badge>
                    <Button size="sm" variant="ghost">Revise</Button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Readiness Radar */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Readiness Radar</h2>
              <span className="text-2xl font-bold gradient-text">{readiness}%</span>
            </div>
            <div className="space-y-3">
              {SKILL_BARS.map(s => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#1e2340] dark:text-[#9096B0]">{s.label}</span>
                    <span className="font-medium text-[#07090f] dark:text-[#F0F2FF]">{s.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${s.color} transition-all`} style={{ width: `${s.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* XP Earn Guide */}
          <Card className="p-5">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3 flex items-center gap-2"><Zap size={15} className="text-amber-500"/> Earn XP</h2>
            <div className="space-y-1.5">
              {XP_ACTIONS.slice(0, 6).map(a => (
                <div key={a.id} className="flex items-center justify-between text-xs">
                  <span className="text-[#1e2340] dark:text-[#9096B0]">{a.icon} {a.label}</span>
                  <span className="font-bold text-amber-500">+{a.xp}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick actions */}
          <Card className="p-5">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3">Quick Actions</h2>
            <div className="flex flex-col gap-2">
              {[
                { label: '💻 Practice DSA', to: '/app/subjects' },
                { label: '🧮 Aptitude Quiz', to: '/app/aptitude' },
                { label: '🎤 Mock Interview', to: '/app/interview' },
                { label: '📄 Resume Check', to: '/app/resume' },
              ].map(a => (
                <a key={a.label} href={a.to} className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 text-sm text-[#1e2340] dark:text-[#9096B0] hover:text-indigo-600 dark:hover:text-indigo-400 transition-all">
                  {a.label}
                </a>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
