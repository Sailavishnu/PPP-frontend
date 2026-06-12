import { Activity, AlertCircle, RefreshCw, ShieldCheck, UserPlus, Users, UserX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../services/adminService';

const metricCards = [
  { key: 'totalUsers', label: 'Total Users', icon: Users },
  { key: 'activeUsers', label: 'Active Users', icon: ShieldCheck },
  { key: 'suspendedUsers', label: 'Suspended Users', icon: UserX },
  { key: 'newUsersThisWeek', label: 'New Users This Week', icon: UserPlus },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;

    async function fetchDashboard() {
      try {
        const response = await getDashboard();
        if (alive) setData(response);
      } catch {
        if (alive) setError('Failed to load dashboard.');
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchDashboard();
    return () => {
      alive = false;
    };
  }, []);

  if (loading) return <DashboardSkeleton />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

  const metrics = data?.metrics || {};
  const activity = data?.recentActivity || [];
  const platformOverview = data?.platformOverview || [];

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map(({ key, label, icon: Icon }) => (
          <article key={key} className="glass rounded-[26px] border border-white/30 p-4">
            <div className="mb-3.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">
                {label}
              </span>
              <div className="rounded-2xl bg-[#111C45] p-2.5 text-white">
                <Icon size={17} />
              </div>
            </div>
            <p className="text-[2rem] font-black leading-none text-[#0F1730] dark:text-white">
              {metrics[key]?.toLocaleString?.() ?? metrics[key] ?? 0}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-3.5 xl:grid-cols-[1.22fr_0.98fr]">
        <article className="glass rounded-[26px] border border-white/30 p-4">
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
                Recent Activity
              </p>
              <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">Latest platform events</h2>
            </div>
            <Activity className="text-[#111C45] dark:text-[#D7DEFF]" size={18} />
          </div>

          {activity.length === 0 ? (
            <EmptyState message="No recent activity is available yet." />
          ) : (
            <div className="max-h-[420px] space-y-2.5 overflow-auto pr-1">
              {activity.map((item, index) => (
                <div
                  key={`${item.type}-${item.date}-${index}`}
                  className="rounded-2xl border border-white/25 bg-white/45 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/5"
                >
                  <p className="text-sm font-semibold text-[#162142] dark:text-white">{item.text}</p>
                  <p className="mt-1 text-xs text-[#5B6489] dark:text-[#9096B0]">
                    {new Date(item.date).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="glass rounded-[26px] border border-white/30 p-4">
          <div className="mb-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
              Platform Overview
            </p>
            <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">User account snapshot</h2>
          </div>

          {platformOverview.length === 0 ? (
            <EmptyState message="No platform overview data is available." />
          ) : (
            <div className="space-y-2.5">
              {platformOverview.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white/45 px-3.5 py-2.5 dark:bg-white/5">
                  <span className="text-sm font-medium text-[#415076] dark:text-[#B9C3F5]">{item.label}</span>
                  <span className="text-lg font-black text-[#0F1730] dark:text-white">{item.value}</span>
                </div>
              ))}
            </div>
          )}

          <Link
            to="/admin/users"
            className="mt-4 inline-flex rounded-2xl bg-[#111C45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#18265D]"
          >
            Open User Management
          </Link>
        </article>
      </section>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="rounded-[24px] border border-dashed border-white/30 px-4 py-10 text-center text-sm text-[#5B6489] dark:border-white/10 dark:text-[#9096B0]">
      {message}
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="glass rounded-[28px] border border-white/30 p-10 text-center">
      <AlertCircle className="mx-auto text-rose-500" size={28} />
      <p className="mt-4 text-base font-semibold text-rose-600 dark:text-rose-300">{message}</p>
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

function DashboardSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="glass h-32 rounded-[26px] border border-white/30" />
        ))}
      </div>
      <div className="grid gap-3.5 xl:grid-cols-[1.22fr_0.98fr]">
        <div className="glass h-[26rem] rounded-[26px] border border-white/30" />
        <div className="glass h-[26rem] rounded-[26px] border border-white/30" />
      </div>
    </div>
  );
}
