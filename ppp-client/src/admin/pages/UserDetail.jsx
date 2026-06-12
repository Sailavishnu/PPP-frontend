import {
  AlertCircle,
  ArrowLeft,
  Ban,
  CheckCircle2,
  FileText,
  RefreshCw,
  Save,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getUserById, reactivateUser, suspendUser, updateAdminNotes } from '../services/adminService';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [notes, setNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function fetchUser() {
      setLoading(true);
      setError('');

      try {
        const response = await getUserById(id);
        if (!isActive) return;
        setUser(response);
        setNotes(response.adminNotes || '');
      } catch {
        if (isActive) {
          setError('Failed to load user details.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchUser();

    return () => {
      isActive = false;
    };
  }, [id]);

  async function handleStatusChange(nextAction) {
    setBusy(true);
    try {
      if (nextAction === 'suspend') {
        await suspendUser(id);
        setUser((current) => ({
          ...current,
          account: { ...current.account, status: 'suspended' },
        }));
      } else {
        await reactivateUser(id);
        setUser((current) => ({
          ...current,
          account: { ...current.account, status: 'active' },
        }));
      }
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to update account status.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveNotes() {
    setSavingNotes(true);
    try {
      const response = await updateAdminNotes(id, notes);
      setUser((current) => ({ ...current, adminNotes: response.adminNotes }));
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to save notes.');
    } finally {
      setSavingNotes(false);
    }
  }

  if (loading) {
    return <DetailSkeleton />;
  }

  if (error || !user) {
    return (
      <div className="glass rounded-[28px] border border-white/30 p-10 text-center">
        <AlertCircle className="mx-auto text-rose-500" size={28} />
        <p className="mt-4 text-base font-semibold text-rose-600 dark:text-rose-300">{error || 'User not found.'}</p>
        <button
          type="button"
          onClick={() => navigate('/admin/users')}
          className="mt-4 rounded-2xl bg-[#111C45] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#18265D]"
        >
          Back to Users
        </button>
      </div>
    );
  }

  const isSuspended = user.account?.status === 'suspended';

  return (
    <div className="space-y-5">
      <section className="glass rounded-[28px] border border-white/30 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <button
              type="button"
              onClick={() => navigate('/admin/users')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4D597E] transition hover:text-[#111C45] dark:text-[#B9C3F5] dark:hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to Users
            </button>
            <h1 className="mt-3 text-3xl font-black text-[#0F1730] dark:text-white">{user.basicInformation.name}</h1>
            <p className="mt-2 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{user.basicInformation.email}</p>
            <div className="mt-3">
              <StatusBadge status={user.account.status} />
            </div>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={() => handleStatusChange(isSuspended ? 'reactivate' : 'suspend')}
            className={[
              'inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-60',
              isSuspended ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700',
            ].join(' ')}
          >
            {busy ? <RefreshCw className="animate-spin" size={16} /> : isSuspended ? <CheckCircle2 size={16} /> : <Ban size={16} />}
            {isSuspended ? 'Reactivate User' : 'Suspend User'}
          </button>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <InfoSection
          title="Basic Information"
          rows={[
            ['Name', user.basicInformation.name],
            ['Email', user.basicInformation.email],
            ['Phone', user.basicInformation.phone || 'Not available'],
          ]}
        />
        <InfoSection
          title="Education"
          rows={[
            ['College', user.education.college || 'Not available'],
            ['Degree', user.education.degree || 'Not available'],
            ['Year', user.education.year || 'Not available'],
          ]}
        />
        <InfoSection
          title="Profile"
          rows={[
            ['Skills', user.profile.skills.length ? user.profile.skills.join(', ') : 'No skills captured yet'],
            ['Interests', user.profile.interests.length ? user.profile.interests.join(', ') : 'No interests captured yet'],
          ]}
        />
        <InfoSection
          title="Activity"
          rows={[
            ['Tests Attempted', user.activity.testsAttempted],
            ['AI Interviews Taken', user.activity.aiInterviewsTaken],
            ['Resume Generated', user.activity.resumeGenerated],
            ['Roadmaps Generated', user.activity.roadmapsGenerated],
          ]}
        />
        <InfoSection
          title="Account"
          rows={[
            ['Registration Date', formatDateTime(user.account.registrationDate)],
            ['Last Login', formatDateTime(user.account.lastLogin)],
            ['Status', user.account.status],
          ]}
        />

        <article className="glass rounded-[28px] border border-white/30 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-2xl bg-[#111C45] p-3 text-white">
              <FileText size={18} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
                Admin Notes
              </p>
              <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">Internal notes</h2>
            </div>
          </div>

          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            maxLength={2000}
            rows={8}
            className="w-full rounded-2xl border border-white/40 bg-white/55 px-4 py-3 text-sm font-medium text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
            placeholder="Add or edit private admin notes for this user"
          />

          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-xs text-[#5B6489] dark:text-[#9096B0]">{notes.length}/2000 characters</span>
            <button
              type="button"
              disabled={savingNotes}
              onClick={handleSaveNotes}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#18265D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {savingNotes ? <RefreshCw className="animate-spin" size={16} /> : <Save size={16} />}
              Save Note
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}

function InfoSection({ title, rows }) {
  return (
    <article className="glass rounded-[28px] border border-white/30 p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
        {title}
      </p>
      <div className="mt-4 space-y-4">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white/35 px-4 py-3 dark:bg-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]">
              {label}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0F1730] dark:text-white">{value}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function StatusBadge({ status }) {
  const isSuspended = status === 'suspended';
  return (
    <span
      className={[
        'inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]',
        isSuspended
          ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      ].join(' ')}
    >
      {isSuspended ? 'Suspended' : 'Active'}
    </span>
  );
}

function formatDateTime(value) {
  return value ? new Date(value).toLocaleString('en-IN') : 'Not available';
}

function DetailSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="glass h-40 rounded-[28px] border border-white/30" />
      <div className="grid gap-5 xl:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="glass h-64 rounded-[28px] border border-white/30" />
        ))}
      </div>
    </div>
  );
}
