import { getRank, getNextRank, xpProgress } from '../../data/mockData';

export default function RankBadge({ xp, showProgress = false, size = 'md' }) {
  const rank = getRank(xp);
  const next = getNextRank(xp);
  const pct = xpProgress(xp);

  const sizeMap = {
    sm: { icon: 'text-sm', label: 'text-xs', pill: 'px-2 py-0.5 gap-1', bar: 'h-1' },
    md: { icon: 'text-base', label: 'text-xs font-semibold', pill: 'px-2.5 py-1 gap-1.5', bar: 'h-1.5' },
    lg: { icon: 'text-xl', label: 'text-sm font-bold', pill: 'px-3 py-1.5 gap-2', bar: 'h-2' },
  };
  const s = sizeMap[size];

  return (
    <div className="inline-flex flex-col gap-1">
      <span
        className={`inline-flex items-center rounded-full border ${s.pill}`}
        style={{ borderColor: rank.color + '55', background: rank.color + '18', color: rank.color }}
      >
        <span className={s.icon}>{rank.icon}</span>
        <span className={s.label}>{rank.label}</span>
        <span className={`${s.label} opacity-70`}>· {xp} XP</span>
      </span>
      {showProgress && next && (
        <div className="flex items-center gap-2">
          <div className={`flex-1 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] ${s.bar} overflow-hidden`}>
            <div
              className={`${s.bar} rounded-full transition-all duration-500`}
              style={{ width: `${pct}%`, background: rank.color }}
            />
          </div>
          <span className="text-[10px] text-[#3d4468] dark:text-[#8890A8] whitespace-nowrap">{next.minXP - xp} XP to {next.label}</span>
        </div>
      )}
    </div>
  );
}
