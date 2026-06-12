import { Activity, ArrowUpRight, BarChart3, CalendarDays, GraduationCap, Mic, RefreshCw, Target, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getAnalytics } from '../services/adminService';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;

    async function fetchAnalytics() {
      try {
        const response = await getAnalytics();
        if (alive) setData(response);
      } catch {
        if (alive) setError('Failed to load analytics.');
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchAnalytics();
    return () => {
      alive = false;
    };
  }, []);

  if (loading) return <AnalyticsSkeleton />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

  const metrics = data?.metrics || {};
  const monthlyGrowth = data?.monthlyGrowth || [];
  const activeTrend = data?.activeUserTrend || [];
  const featureUsage = data?.featureUsage || [];

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={Users} label="Total Users" value={metrics.totalUsers} />
        <MetricCard icon={ArrowUpRight} label="User Growth" value={metrics.userGrowth} />
        <MetricCard icon={Activity} label="Daily Active Users" value={metrics.dailyActiveUsers} />
        <MetricCard icon={GraduationCap} label="Resume Generation" value={metrics.resumeGenerationCount} />
        <MetricCard icon={Mic} label="AI Interview Count" value={metrics.aiInterviewCount} />
        <MetricCard icon={Target} label="Roadmap Count" value={metrics.roadmapCount} />
        <MetricCard icon={CalendarDays} label="Tests Attempted" value={metrics.testsAttempted} />
        <MetricCard icon={BarChart3} label="Feature Usage" value={metrics.featureUsageCount} />
      </section>

      <section className="grid gap-3.5 xl:grid-cols-[1.15fr_0.95fr]">
        <article className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">Monthly Growth</p>
              <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">User growth trend</h2>
            </div>
            <BarChart3 size={18} className="text-[#111C45] dark:text-[#D7DEFF]" />
          </div>
          {monthlyGrowth.length === 0 ? <EmptyState message="No growth data available." /> : <LineChart data={monthlyGrowth} valueKey="count" labelKey="label" />}
        </article>

        <article className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">User Engagement</p>
              <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">Daily active users</h2>
            </div>
            <Activity size={18} className="text-[#111C45] dark:text-[#D7DEFF]" />
          </div>
          {activeTrend.length === 0 ? <EmptyState message="No engagement data available." /> : <LineChart data={activeTrend} valueKey="count" labelKey="date" shortLabels />}
        </article>
      </section>

      <section className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
        <div className="mb-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">Feature Usage Distribution</p>
          <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">Most used platform features</h2>
        </div>
        {featureUsage.length === 0 ? <EmptyState message="No feature usage data available." /> : <BarChart data={featureUsage} />}
      </section>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value }) {
  return (
    <article className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">{label}</span>
        <div className="rounded-2xl bg-[#111C45] p-2.5 text-white">
          <Icon size={17} />
        </div>
      </div>
      <p className="text-[2rem] font-black leading-none text-[#0F1730] dark:text-white">{value ?? 0}</p>
    </article>
  );
}

function EmptyState({ message }) {
  return <div className="rounded-[24px] border border-dashed border-[#D7DCEF] px-4 py-10 text-center text-sm text-[#4D597E] dark:border-white/10 dark:text-[#B9C3F5]">{message}</div>;
}

function LineChart({ data, valueKey, labelKey, shortLabels = false }) {
  const width = 520;
  const height = 200;
  const padding = 20;
  const maxVal = Math.max(...data.map((item) => item[valueKey]), 1);

  const points = data.map((item, index) => {
    const x = padding + (index * (width - padding * 2)) / Math.max(data.length - 1, 1);
    const y = height - padding - ((item[valueKey] || 0) * (height - padding * 2)) / maxVal;
    return { x, y, label: item[labelKey], value: item[valueKey] };
  });

  const path = points.reduce((acc, point, index) => (index === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`), '');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
      <defs>
        <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#111C45" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#111C45" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L ${points[points.length - 1]?.x || 0} ${height - padding} L ${points[0]?.x || 0} ${height - padding} Z`} fill="url(#lineFill)" />
      <path d={path} fill="none" stroke="#111C45" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((point, index) => (
        <g key={`${point.label}-${index}`}>
          <circle cx={point.x} cy={point.y} r="4" fill="#111C45" />
          <text x={point.x} y={point.y - 8} textAnchor="middle" fontSize="9" fill="#5B6489" className="font-bold">
            {point.value}
          </text>
          <text x={point.x} y={height - 4} textAnchor="middle" fontSize="8" fill="#9096B0">
            {shortLabels ? String(point.label).slice(-5) : String(point.label)}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BarChart({ data }) {
  const width = 520;
  const height = 220;
  const padding = 20;
  const barWidth = Math.max(28, Math.min(44, ((width - padding * 2) / Math.max(data.length, 1)) - 10));
  const maxVal = Math.max(...data.map((item) => item.count), 1);
  const gap = (width - padding * 2 - barWidth * data.length) / Math.max(data.length - 1, 1);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
      <defs>
        <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#111C45" />
          <stop offset="100%" stopColor="#4F628F" />
        </linearGradient>
      </defs>
      {data.map((item, index) => {
        const barHeight = ((item.count || 0) * (height - padding * 2)) / maxVal;
        const x = padding + index * (barWidth + gap);
        const y = height - padding - barHeight;
        return (
          <g key={item.label}>
            <rect x={x} y={y} width={barWidth} height={barHeight} rx="8" fill="url(#barFill)" />
            <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fontSize="9" fill="#5B6489" className="font-bold">
              {item.count}
            </text>
            <text x={x + barWidth / 2} y={height - 4} textAnchor="middle" fontSize="8" fill="#9096B0">
              {item.label.length > 14 ? `${item.label.slice(0, 12)}…` : item.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-10 text-center shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
      <p className="text-base font-semibold text-rose-600 dark:text-rose-300">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#18265D]"
      >
        <RefreshCw size={16} />
        Retry
      </button>
    </div>
  );
}

function AnalyticsSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-32 rounded-[26px] border border-[#D7DCEF] bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70" />
        ))}
      </div>
      <div className="grid gap-3.5 xl:grid-cols-[1.15fr_0.95fr]">
        <div className="h-72 rounded-[26px] border border-[#D7DCEF] bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70" />
        <div className="h-72 rounded-[26px] border border-[#D7DCEF] bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70" />
      </div>
      <div className="h-80 rounded-[26px] border border-[#D7DCEF] bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70" />
    </div>
  );
}
