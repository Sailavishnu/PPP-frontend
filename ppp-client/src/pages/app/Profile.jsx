import Card from '../../components/common/Card';
import { useCardAnimate } from '../../hooks/useCardAnimate';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import RankBadge from '../../components/common/RankBadge';
import { useAuthStore } from '../../store/authStore';
import { MOCK_USER, getRank, getNextRank, xpProgress } from '../../data/mockData';
import { Flame, BookOpen, Target, Star } from 'lucide-react';

export default function Profile() {
  const { user } = useAuthStore();
  const skills = user?.skillVector ?? { dsa: 0.55, aptitude: 0.60, coreCS: 0.45, oops: 0.50, communication: 0.65 };
  const xp = user?.xp ?? MOCK_USER.xp;
  const rank = getRank(xp);
  const next = getNextRank(xp);
  const pct = xpProgress(xp);

  const animRef = useCardAnimate();
  return (
    <div className="space-y-6 max-w-2xl" ref={animRef}>
      <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Profile</h1>

      <Card i={0} className="p-6">
        <div className="flex items-start gap-5">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-3xl font-bold">
              {user?.name?.[0] ?? 'U'}
            </div>
            <div className="absolute -bottom-1 -right-1 text-2xl">{rank.icon}</div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{user?.name ?? 'Student'}</h2>
            <div className="text-sm text-[#3d4468] dark:text-[#8890A8] mt-0.5">{user?.email}</div>
            <div className="text-sm text-indigo-500 mt-0.5">{user?.college} · {user?.branch}</div>
            <div className="flex gap-3 mt-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-amber-600 text-sm font-semibold"><Flame size={15}/>{user?.streak ?? 14} day streak</div>
              <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-semibold"><BookOpen size={15}/>42 solved</div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-sm font-semibold"><Target size={15}/>Stage {user?.currentStage ?? 2}</div>
            </div>
          </div>
          <Button variant="secondary" size="sm">Edit Profile</Button>
        </div>
      </Card>

      {/* XP / Rank card */}
      <Card i={0} className="p-5 overflow-hidden relative">
        <div className="absolute inset-0 opacity-5" style={{ background: `radial-gradient(ellipse at 80% 50%, ${rank.color}, transparent 70%)` }}/>
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{rank.icon}</span>
              <div>
                <div className="font-bold" style={{ color: rank.color }}>{rank.label}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{rank.perks}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] flex items-center gap-1 justify-end">
                <Star size={14} fill="#FFD700" stroke="#FFD700"/> {xp}
              </div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">Total XP</div>
            </div>
          </div>
          <div className="h-2 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden mb-1">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: rank.color }}/>
          </div>
          {next
            ? <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">{pct}% · {next.minXP - xp} XP to {next.icon} {next.label}</p>
            : <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">Maximum rank achieved!</p>
          }
        </div>
      </Card>

      <Card i={0} className="p-6">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Skill Profile</h2>
        <div className="space-y-4">
          {Object.entries(skills).map(([skill, val]) => (
            <div key={skill}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-[#1e2340] dark:text-[#9096B0] capitalize">{skill.replace('coreCS', 'Core CS')}</span>
                <span className="text-[#07090f] dark:text-[#F0F2FF] font-semibold">{Math.round(val * 100)}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all" style={{ width: `${val * 100}%` }}/>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card i={0} className="p-6">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Target Companies</h2>
        <div className="flex flex-wrap gap-2">
          {(user?.targetCompanies ?? ['TCS', 'Infosys', 'Amazon']).map(c => (
            <Badge key={c} variant="accent">{c}</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}
