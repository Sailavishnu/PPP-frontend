import { Activity, AlertCircle, RefreshCw, ShieldCheck, UserPlus, Users, UserX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../services/adminService';

const metricCards = [
  { key: 'totalUsers', label: 'Total Users', icon: Users, tone: 'bg-[#EEF4FF] text-[#2E6CF6] ring-[#CFE0FF]' },
  { key: 'activeUsers', label: 'Active Users', icon: ShieldCheck, tone: 'bg-[#EAF9F0] text-[#189A55] ring-[#CDEFD9]' },
  { key: 'suspendedUsers', label: 'Suspended Users', icon: UserX, tone: 'bg-[#FEF0EF] text-[#DE4B3C] ring-[#FFD4CF]' },
  { key: 'newUsersThisWeek', label: 'New Users This Week', icon: UserPlus, tone: 'bg-[#FFF6DF] text-[#C47B00] ring-[#FFE3A6]' },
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
        {metricCards.map(({ key, label, icon: Icon, tone }) => (
          <article
            key={key}
            className={`group relative overflow-hidden rounded-[24px] border border-[#D8E2F0] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(15,23,48,0.08)] ${tone}`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-current/15" />
            <div className="mb-3.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#54607F]">
                {label}
              </span>
              <div className={`rounded-2xl p-2.5 ring-1 ${tone}`}>
                <Icon size={17} />
              </div>
            </div>
            <p className="text-[2rem] font-black leading-none text-[#0F1730]">
              {metrics[key]?.toLocaleString?.() ?? metrics[key] ?? 0}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-3.5 xl:grid-cols-[1.22fr_0.98fr]">
        <article className="rounded-[24px] border border-[#D8E2F0] bg-white p-4 shadow-sm transition hover:shadow-[0_14px_30px_rgba(15,23,48,0.06)]">
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489]">
                Recent Activity
              </p>
              <h2 className="mt-1 text-xl font-black text-[#0F1730]">Latest platform events</h2>
            </div>
            <Activity className="text-[#2E6CF6]" size={18} />
          </div>

          {activity.length === 0 ? (
            <EmptyState message="No recent activity is available yet." />
          ) : (
            <div className="max-h-[420px] space-y-2.5 overflow-auto pr-1">
              {activity.map((item, index) => (
                <div
                  key={`${item.type}-${item.date}-${index}`}
                  className="rounded-2xl border border-[#E8EEF6] bg-[#F8FAFD] px-3.5 py-2.5 transition hover:border-[#CFE0FF] hover:bg-[#F3F8FF]"
                >
                  <p className="text-sm font-semibold text-[#162142]">{item.text}</p>
                  <p className="mt-1 text-xs text-[#5B6489]">
                    {new Date(item.date).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="rounded-[24px] border border-[#D8E2F0] bg-white p-4 shadow-sm transition hover:shadow-[0_14px_30px_rgba(15,23,48,0.06)]">
          <div className="mb-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489]">
              Platform Overview
            </p>
            <h2 className="mt-1 text-xl font-black text-[#0F1730]">User account snapshot</h2>
          </div>

          {platformOverview.length === 0 ? (
            <EmptyState message="No platform overview data is available." />
          ) : (
            <div className="space-y-2.5">
              {platformOverview.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl bg-[#F8FAFD] px-3.5 py-2.5 transition hover:bg-[#F3F8FF]">
                  <span className="text-sm font-medium text-[#415076]">{item.label}</span>
                  <span className="text-lg font-black text-[#0F1730]">{item.value}</span>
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
    <div className="rounded-[24px] border border-dashed border-[#D8E2F0] bg-[#F8FAFD] px-4 py-10 text-center text-sm text-[#5B6489]">
      {message}
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-[28px] border border-[#D8E2F0] bg-white p-10 text-center shadow-sm">
      <AlertCircle className="mx-auto text-rose-500" size={28} />
      <p className="mt-4 text-base font-semibold text-rose-600">{message}</p>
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
        <div key={index} className="h-32 rounded-[26px] border border-[#D8E2F0] bg-white shadow-sm" />
      ))}
      </div>
      <div className="grid gap-3.5 xl:grid-cols-[1.22fr_0.98fr]">
        <div className="h-[26rem] rounded-[26px] border border-[#D8E2F0] bg-white shadow-sm" />
        <div className="h-[26rem] rounded-[26px] border border-[#D8E2F0] bg-white shadow-sm" />
      </div>
    </div>
  );
}
