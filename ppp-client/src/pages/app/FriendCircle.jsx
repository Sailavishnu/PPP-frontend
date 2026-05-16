import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import RankBadge from '../../components/common/RankBadge';
import { MOCK_FRIENDS, MOCK_USER, getRank } from '../../data/mockData';
import { UserPlus, Flame, Trophy } from 'lucide-react';
import { useCardAnimate } from '../../hooks/useCardAnimate';

const ME = { id: 0, name: 'You', college: 'VIT Chennai', streak: MOCK_USER.streak, solved: 42, stage: 2, avatar: MOCK_USER.name[0], targetCompany: 'Amazon', xp: MOCK_USER.xp };
const LEADERBOARD = [ME, ...MOCK_FRIENDS].sort((a, b) => b.xp - a.xp);

export default function FriendCircle() {
  const animRef = useCardAnimate();
  return (
    <div className="space-y-6" ref={animRef}>
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Friend Circle</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">Accountability without public leaderboards</p>
        </div>
        <Button><UserPlus size={16}/> Add Friend</Button>
      </div>

      {/* XP Leaderboard */}
      <Card i={0} className="p-5">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4 flex items-center gap-2">
          <Trophy size={16} className="text-amber-500"/> XP Leaderboard
        </h2>
        <div className="space-y-2">
          {LEADERBOARD.map((f, idx) => {
            const rank = getRank(f.xp);
            const isMe = f.id === 0;
            return (
              <div key={f.id} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${isMe ? 'border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-900/10' : 'border-[#E2E6F0] dark:border-[#272A38]'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${idx === 0 ? 'bg-amber-400 text-white' : idx === 1 ? 'bg-slate-400 text-white' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-white/30 dark:bg-white/08 text-[#3d4468] dark:text-[#8890A8]'}`}>
                  {idx + 1}
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {f.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] truncate">{isMe ? 'You' : f.name}</div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8] truncate">{f.college}</div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold rounded-full px-2 py-0.5" style={{ background: rank.color + '18', color: rank.color }}>
                  {rank.icon} {f.xp} XP
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Friend cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {MOCK_FRIENDS.map((f, idx) => {
          const rank = getRank(f.xp);
          return (
            <Card key={f.id} i={idx + 1} hover className="p-5">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
                    {f.avatar}
                  </div>
                  <div className="absolute -bottom-1 -right-1 text-base leading-none">{rank.icon}</div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">{f.name}</h3>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{f.college}</div>
                  <div className="text-xs text-indigo-500 mt-0.5">Target: {f.targetCompany}</div>
                  <div className="mt-1.5">
                    <RankBadge xp={f.xp} size="sm"/>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-amber-500 text-sm font-semibold">
                  <Flame size={14}/>{f.streak}d
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="p-2 rounded-xl bg-white/20 dark:bg-white/05">
                  <div className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF]">{f.streak}</div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">Streak</div>
                </div>
                <div className="p-2 rounded-xl bg-white/20 dark:bg-white/05">
                  <div className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF]">{f.solved}</div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">Solved</div>
                </div>
                <div className="p-2 rounded-xl bg-white/20 dark:bg-white/05">
                  <div className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF]">{f.stage}</div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">Stage</div>
                </div>
              </div>
              <Button size="sm" variant="secondary" className="w-full">View Profile</Button>
            </Card>
          );
        })}
      </div>

      {/* Invite */}
      <Card className="p-6 text-center border-dashed">
        <div className="text-3xl mb-3">👥</div>
        <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-1">Invite classmates</h3>
        <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-4">Studying together increases placement rate by 2x</p>
        <div className="flex gap-2 max-w-sm mx-auto">
          <input className="flex-1 px-3 py-2 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/40 dark:bg-white/06 text-sm outline-none focus:border-indigo-500" placeholder="Enter email…"/>
          <Button size="sm">Send Invite</Button>
        </div>
      </Card>
    </div>
  );
}
