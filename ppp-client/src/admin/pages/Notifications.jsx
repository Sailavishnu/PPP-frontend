import {
  AlertCircle,
  Bell,
  Eye,
  LoaderCircle,
  MessageSquareText,
  PencilLine,
  Send,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getNotifications, getUsers, saveNotificationDraft, sendNotification } from '../services/adminService';

const initialComposer = {
  title: '',
  subject: '',
  message: '',
  recipientType: 'all_users',
  recipientUserId: '',
};

const defaultStats = {
  totalNotificationsSent: 0,
  draftNotifications: 0,
  notificationsSentToday: 0,
  deliverySuccessRate: 0,
};

export default function Notifications() {
  const [stats, setStats] = useState(defaultStats);
  const [notifications, setNotifications] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1, limit: 10 });
  const [filters, setFilters] = useState({ search: '', status: '', page: 1 });
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [composer, setComposer] = useState(initialComposer);
  const [savingDraft, setSavingDraft] = useState(false);
  const [sending, setSending] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [recipientSearch, setRecipientSearch] = useState('');
  const [recipientCandidates, setRecipientCandidates] = useState([]);
  const [recipientLoading, setRecipientLoading] = useState(false);
  const [recipientSelected, setRecipientSelected] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilters((current) => ({ ...current, search: searchInput.trim(), page: 1 }));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let alive = true;

    async function fetchNotifications() {
      setLoading(true);
      setError('');

      try {
        const response = await getNotifications({
          page: filters.page,
          limit: 10,
          search: filters.search,
          status: filters.status || undefined,
        });

        if (!alive) return;
        setNotifications(response.notifications || []);
        setPagination(response.pagination || { total: 0, page: 1, pages: 1, limit: 10 });
        setStats(response.stats || defaultStats);
      } catch {
        if (alive) setError('Failed to load notifications.');
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchNotifications();
    return () => {
      alive = false;
    };
  }, [filters.page, filters.search, filters.status, refreshToken]);

  useEffect(() => {
    let alive = true;

    async function fetchRecipients() {
      if (composer.recipientType !== 'specific_user' || recipientSearch.trim().length < 2) {
        setRecipientCandidates([]);
        return;
      }

      setRecipientLoading(true);
      try {
        const response = await getUsers({ page: 1, limit: 8, search: recipientSearch.trim() });
        if (!alive) return;
        setRecipientCandidates(response.users || []);
      } catch {
        if (alive) setRecipientCandidates([]);
      } finally {
        if (alive) setRecipientLoading(false);
      }
    }

    const timer = window.setTimeout(fetchRecipients, 300);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [composer.recipientType, recipientSearch]);

  const recipientLabel = useMemo(() => {
    if (composer.recipientType === 'all_users') return 'All Users';
    if (composer.recipientType === 'active_users') return 'Active Users';
    if (recipientSelected?.name) return recipientSelected.name;
    return 'Specific User';
  }, [composer.recipientType, recipientSelected]);

  async function submitDraft() {
    setSavingDraft(true);
    try {
      await saveNotificationDraft(composer);
      setComposer(initialComposer);
      setRecipientSearch('');
      setRecipientSelected(null);
      setFilters((current) => ({ ...current, page: 1 }));
      setRefreshToken((value) => value + 1);
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to save draft.');
    } finally {
      setSavingDraft(false);
    }
  }

  async function submitSend() {
    setSending(true);
    try {
      await sendNotification(composer);
      setConfirmOpen(false);
      setComposer(initialComposer);
      setRecipientSearch('');
      setRecipientSelected(null);
      setFilters((current) => ({ ...current, page: 1 }));
      setRefreshToken((value) => value + 1);
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to send notification.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {[
          ['Total Notifications Sent', stats.totalNotificationsSent],
          ['Draft Notifications', stats.draftNotifications],
          ['Notifications Sent Today', stats.notificationsSentToday],
          ['Delivery Success Rate', `${stats.deliverySuccessRate}%`],
        ].map(([label, value]) => (
          <article key={label} className="glass rounded-[26px] border border-white/30 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">{label}</p>
            <p className="mt-3 text-[2rem] font-black leading-none text-[#0F1730] dark:text-white">{value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <article className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-2xl bg-[#111C45] p-3 text-white">
              <Bell size={18} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
                Notification Composer
              </p>
              <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">Create platform announcement</h2>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Notification Title">
              <input
                value={composer.title}
                onChange={(event) => setComposer((current) => ({ ...current, title: event.target.value }))}
                className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                placeholder="New feature release"
              />
            </Field>
            <Field label="Email Subject">
              <input
                value={composer.subject}
                onChange={(event) => setComposer((current) => ({ ...current, subject: event.target.value }))}
                className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                placeholder="PPP platform update"
              />
            </Field>
          </div>

          <Field label="Message">
            <textarea
              value={composer.message}
              onChange={(event) => setComposer((current) => ({ ...current, message: event.target.value }))}
              rows={7}
              className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
              placeholder="Write the notification body here."
            />
          </Field>

          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Recipient Type">
              <select
                value={composer.recipientType}
                onChange={(event) => {
                  setComposer((current) => ({ ...current, recipientType: event.target.value, recipientUserId: '' }));
                  setRecipientSelected(null);
                }}
                className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-semibold text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <option value="all_users">All Users</option>
                <option value="active_users">Active Users</option>
                <option value="specific_user">Specific User</option>
              </select>
            </Field>
            <div className="flex items-end justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/60 px-4 py-3 text-sm font-bold text-[#0F1730] transition hover:bg-white/85 dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <Eye size={16} />
                Preview
              </button>
              <button
                type="button"
                onClick={submitDraft}
                disabled={savingDraft}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#3343A0] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#27337D] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {savingDraft ? <LoaderCircle className="animate-spin" size={16} /> : <PencilLine size={16} />}
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#18265D] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? <LoaderCircle className="animate-spin" size={16} /> : <Send size={16} />}
                Send
              </button>
            </div>
          </div>

          {composer.recipientType === 'specific_user' ? (
            <div className="relative mt-3">
              <Field label="Search User">
                <input
                  value={recipientSearch}
                  onChange={(event) => setRecipientSearch(event.target.value)}
                  className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  placeholder="Search by name or email"
                />
              </Field>

              {(recipientLoading || recipientCandidates.length > 0) ? (
                <div className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl border border-[#D7DCEF] bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#101526]">
                  {recipientLoading ? (
                    <div className="p-3 text-sm text-[#4D597E] dark:text-[#B9C3F5]">Searching users...</div>
                  ) : null}
                  {recipientCandidates.map((user) => (
                    <button
                      key={user._id}
                      type="button"
                      onClick={() => {
                        setRecipientSelected(user);
                        setComposer((current) => ({ ...current, recipientUserId: user._id }));
                        setRecipientSearch(`${user.name} • ${user.email}`);
                        setRecipientCandidates([]);
                      }}
                      className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition hover:bg-[#F3F5FB] dark:hover:bg-white/5"
                    >
                      <span className="font-semibold text-[#0F1730] dark:text-white">{user.name}</span>
                      <span className="text-xs text-[#5B6489] dark:text-[#9096B0]">{user.email}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="mt-4 rounded-[24px] border border-dashed border-white/25 bg-white/45 p-4 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">Recipient Preview</p>
            <p className="mt-2 text-sm font-semibold text-[#0F1730] dark:text-white">{recipientLabel}</p>
          </div>

          {error ? (
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-200">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}
        </article>

        <article className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
                Notification History
              </p>
              <h2 className="mt-1 text-xl font-black text-[#0F1730] dark:text-white">Recent campaigns</h2>
            </div>
            <div className="flex gap-2">
              <label className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#5B6489] dark:text-[#9096B0]" size={14} />
                <input
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search"
                  className="w-44 rounded-2xl border border-[#D7DCEF] bg-white py-2.5 pl-9 pr-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </label>
              <select
                value={filters.status}
                onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value, page: 1 }))}
                className="rounded-2xl border border-[#D7DCEF] bg-white px-3 py-2.5 text-sm font-semibold text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <option value="">All</option>
                <option value="draft">Draft</option>
                <option value="sent">Sent</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          {loading ? <HistorySkeleton /> : null}
          {!loading && error ? <EmptyState message={error} icon={AlertCircle} /> : null}
          {!loading && !error && notifications.length === 0 ? (
            <EmptyState message="No notifications have been created yet." icon={MessageSquareText} />
          ) : null}

          {!loading && !error && notifications.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-[#F7F8FC] dark:bg-white/5">
                    <tr>
                      {['Title', 'Recipient Group', 'Sent By', 'Recipient Count', 'Status', 'Sent Date'].map((heading) => (
                        <th
                          key={heading}
                          className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {notifications.map((item) => (
                      <tr key={item._id} className="border-t border-[#EEF1F7] dark:border-white/10">
                        <td className="px-4 py-3.5 text-sm font-semibold text-[#0F1730] dark:text-white">{item.title}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{formatRecipientType(item.recipientType)}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{item.sentBy || 'PPP Admin'}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{item.recipientCount || 0}</td>
                        <td className="px-4 py-3.5"><StatusBadge status={item.status} /></td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">
                          {item.sentDate ? new Date(item.sentDate).toLocaleString('en-IN') : 'Not sent'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <PaginationBar pagination={pagination} onPageChange={(page) => setFilters((current) => ({ ...current, page }))} />
            </>
          ) : null}
        </article>
      </section>

      {previewOpen ? (
        <Modal title="Notification Preview" onClose={() => setPreviewOpen(false)}>
          <div className="space-y-3 text-sm text-[#0F1730] dark:text-white">
            <PreviewRow label="Title" value={composer.title || 'Untitled notification'} />
            <PreviewRow label="Subject" value={composer.subject || 'No subject'} />
            <PreviewRow label="Recipient" value={recipientLabel} />
            <div className="rounded-2xl bg-[#F7F8FC] p-4 dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">Message</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#162142] dark:text-[#E7EBFF]">{composer.message || 'No message written yet.'}</p>
            </div>
          </div>
        </Modal>
      ) : null}

      {confirmOpen ? (
        <Modal title="Send Notification" onClose={() => setConfirmOpen(false)}>
          <div className="space-y-4">
            <p className="text-sm leading-6 text-[#4D597E] dark:text-[#B9C3F5]">
              This will send the notification to {recipientLabel.toLowerCase()}. Please confirm before continuing.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-2xl border border-white/30 px-4 py-2.5 text-sm font-semibold text-[#0F1730] transition hover:bg-white/60 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitSend}
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#18265D] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? <LoaderCircle className="animate-spin" size={16} /> : <Send size={16} />}
                Confirm Send
              </button>
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#162142] dark:text-[#E7EBFF]">{label}</span>
      {children}
    </label>
  );
}

function StatusBadge({ status }) {
  const tone =
    status === 'sent'
      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
      : status === 'failed'
        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
        : 'bg-amber-500/15 text-amber-700 dark:text-amber-300';

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ${tone}`}>
      {status || 'Draft'}
    </span>
  );
}

function formatRecipientType(value) {
  if (value === 'all_users') return 'All Users';
  if (value === 'active_users') return 'Active Users';
  if (value === 'specific_user') return 'Specific User';
  return value || 'All Users';
}

function PaginationBar({ pagination, onPageChange }) {
  return (
    <div className="flex flex-col gap-3 border-t border-[#EEF1F7] px-1 pt-3.5 text-sm text-[#4D597E] dark:border-white/10 dark:text-[#B9C3F5] md:flex-row md:items-center md:justify-between">
      <span>
        Showing page {pagination.page} of {pagination.pages}. Total notifications: {pagination.total}.
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={pagination.page <= 1}
          onClick={() => onPageChange(Math.max(1, pagination.page - 1))}
          className="rounded-2xl border border-white/30 px-4 py-2 font-semibold transition hover:bg-white/45 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/5"
        >
          Previous
        </button>
        <button
          type="button"
          disabled={pagination.page >= pagination.pages}
          onClick={() => onPageChange(Math.min(pagination.pages, pagination.page + 1))}
          className="rounded-2xl border border-white/30 px-4 py-2 font-semibold transition hover:bg-white/45 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/5"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function PreviewRow({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#F7F8FC] px-4 py-3 dark:bg-white/5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">{label}</p>
      <p className="mt-1 text-sm font-semibold text-[#162142] dark:text-[#E7EBFF]">{value}</p>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#07111F]/55 px-4 py-6 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[28px] border border-white/20 bg-white p-5 shadow-2xl dark:bg-[#0F1320]">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-xl font-black text-[#0F1730] dark:text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#5B6489] transition hover:bg-[#F1F4FB] hover:text-[#0F1730] dark:hover:bg-white/5 dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState({ message, icon: Icon }) {
  return (
    <div className="rounded-[24px] border border-dashed border-white/30 px-4 py-10 text-center text-sm text-[#5B6489] dark:border-white/10 dark:text-[#9096B0]">
      {Icon ? <Icon className="mx-auto mb-3" size={22} /> : null}
      {message}
    </div>
  );
}

function HistorySkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="h-14 rounded-2xl bg-[#F2F4FA] dark:bg-white/5" />
      ))}
    </div>
  );
}
