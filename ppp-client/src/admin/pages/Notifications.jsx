import {
  AlertCircle,
  Bell,
  Eye,
  History,
  LoaderCircle,
  MessageSquareText,
  PencilLine,
  Search,
  Send,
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
  const [historyOpen, setHistoryOpen] = useState(false);
  const [draftsOpen, setDraftsOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [recipientSearch, setRecipientSearch] = useState('');
  const [recipientCandidates, setRecipientCandidates] = useState([]);
  const [recipientLoading, setRecipientLoading] = useState(false);
  const [recipientSelected, setRecipientSelected] = useState(null);
  const [historyItems, setHistoryItems] = useState([]);
  const [draftItems, setDraftItems] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [draftsLoading, setDraftsLoading] = useState(false);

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

  async function openHistory() {
    setHistoryOpen(true);
    if (historyItems.length > 0) return;

    setHistoryLoading(true);
    try {
      const response = await getNotifications({ page: 1, limit: 12, status: 'sent' });
      setHistoryItems(response.notifications || []);
    } catch {
      setHistoryItems([]);
    } finally {
      setHistoryLoading(false);
    }
  }

  async function openDrafts() {
    setDraftsOpen(true);
    if (draftItems.length > 0) return;

    setDraftsLoading(true);
    try {
      const response = await getNotifications({ page: 1, limit: 12, status: 'draft' });
      setDraftItems(response.notifications || []);
    } catch {
      setDraftItems([]);
    } finally {
      setDraftsLoading(false);
    }
  }

  function loadDraft(item) {
    setComposer({
      title: item.title || '',
      subject: item.subject || '',
      message: item.message || '',
      recipientType: item.recipientType || 'all_users',
      recipientUserId: item.recipientUserId || '',
    });
    setRecipientSelected(null);
    setRecipientSearch('');
    setDraftsOpen(false);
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
          <article key={label} className="rounded-[24px] border border-[#D8E2F0] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(15,23,48,0.06)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489]">{label}</p>
            <p className="mt-3 text-[2rem] font-black leading-none text-[#0F1730]">{value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-[26px] border border-[#D8E2F0] bg-white p-4 shadow-sm">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-2xl bg-[#111C45] p-3 text-white">
                <Bell size={18} />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489]">
                  Notification Composer
                </p>
                <h2 className="mt-1 text-xl font-black text-[#0F1730]">Create platform announcement</h2>
              </div>
            </div>
            <p className="text-sm leading-6 text-[#4D597E]">
              Use the full space below to write the message, then save a draft or send it straight away.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={openHistory}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-bold text-[#0F1730] transition hover:bg-[#F7F9FC]"
            >
              <History size={16} />
              History
            </button>
            <button
              type="button"
              onClick={openDrafts}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D8E2F0] bg-[#F8FAFD] px-4 py-3 text-sm font-bold text-[#0F1730] transition hover:bg-[#EEF4FF]"
            >
              <PencilLine size={16} />
              Drafts
            </button>
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-bold text-[#0F1730] transition hover:bg-[#F7F9FC]"
            >
              <Eye size={16} />
              Preview
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Notification Title">
            <input
              value={composer.title}
              onChange={(event) => setComposer((current) => ({ ...current, title: event.target.value }))}
              className="w-full rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
              placeholder="New feature release"
            />
          </Field>
          <Field label="Email Subject">
            <input
              value={composer.subject}
              onChange={(event) => setComposer((current) => ({ ...current, subject: event.target.value }))}
              className="w-full rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
              placeholder="PPP platform update"
            />
          </Field>
        </div>

        <Field label="Message">
          <textarea
            value={composer.message}
            onChange={(event) => setComposer((current) => ({ ...current, message: event.target.value }))}
            rows={12}
            className="min-h-[18rem] w-full rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-medium leading-6 text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
            placeholder="Write the notification body here."
          />
        </Field>

        <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
          <Field label="Recipient Type">
            <select
              value={composer.recipientType}
              onChange={(event) => {
                setComposer((current) => ({ ...current, recipientType: event.target.value, recipientUserId: '' }));
                setRecipientSelected(null);
              }}
              className="w-full rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
            >
              <option value="all_users">All Users</option>
              <option value="active_users">Active Users</option>
              <option value="specific_user">Specific User</option>
            </select>
          </Field>
          <div className="flex flex-wrap items-end gap-2">
            <button
              type="button"
              onClick={submitDraft}
              disabled={savingDraft}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-bold text-[#0F1730] transition hover:bg-[#F7F9FC] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {savingDraft ? <LoaderCircle className="animate-spin" size={16} /> : <PencilLine size={16} />}
              Save Draft
            </button>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#2E6CF6] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#2458CC] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sending ? <LoaderCircle className="animate-spin" size={16} /> : <Send size={16} />}
              Send Now
            </button>
          </div>
        </div>

        {composer.recipientType === 'specific_user' ? (
          <div className="relative mt-3">
            <Field label="Search User">
              <input
                value={recipientSearch}
                onChange={(event) => setRecipientSearch(event.target.value)}
                className="w-full rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
                placeholder="Search by name or email"
              />
            </Field>

            {(recipientLoading || recipientCandidates.length > 0) ? (
              <div className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl border border-[#D8E2F0] bg-white p-2 shadow-xl">
                {recipientLoading ? (
                  <div className="p-3 text-sm text-[#4D597E]">Searching users...</div>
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
                    className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition hover:bg-[#F3F5FB]"
                  >
                    <span className="font-semibold text-[#0F1730]">{user.name}</span>
                    <span className="text-xs text-[#5B6489]">{user.email}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-4 rounded-[24px] border border-dashed border-[#D8E2F0] bg-[#F8FAFD] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489]">Recipient Preview</p>
          <p className="mt-2 text-sm font-semibold text-[#0F1730]">{recipientLabel}</p>
        </div>

        {error ? (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}
      </section>

      <section className="overflow-hidden rounded-[26px] border border-[#D8E2F0] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#EEF1F7] px-4 py-3.5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489]">Notification Queue</p>
            <h2 className="mt-1 text-xl font-black text-[#0F1730]">Recent campaigns</h2>
          </div>
          <div className="flex gap-2">
            <label className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#5B6489]" size={14} />
              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search"
                className="w-44 rounded-2xl border border-[#D8E2F0] bg-white py-2.5 pl-9 pr-3 text-sm font-medium text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
              />
            </label>
            <select
              value={filters.status}
              onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value, page: 1 }))}
              className="rounded-2xl border border-[#D8E2F0] bg-white px-3 py-2.5 text-sm font-semibold text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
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
                <thead className="bg-[#F7F8FC]">
                  <tr>
                    {['Title', 'Recipient Group', 'Sent By', 'Recipient Count', 'Status', 'Sent Date'].map((heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {notifications.map((item) => (
                    <tr key={item._id} className="border-t border-[#EEF1F7]">
                      <td className="px-4 py-3.5 text-sm font-semibold text-[#0F1730]">{item.title}</td>
                      <td className="px-4 py-3.5 text-sm text-[#4D597E]">{formatRecipientType(item.recipientType)}</td>
                      <td className="px-4 py-3.5 text-sm text-[#4D597E]">{item.sentBy || 'PPP Admin'}</td>
                      <td className="px-4 py-3.5 text-sm text-[#4D597E]">{item.recipientCount || 0}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={item.status} /></td>
                      <td className="px-4 py-3.5 text-sm text-[#4D597E]">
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
      </section>

      {historyOpen ? (
        <Modal title="Notification History" onClose={() => setHistoryOpen(false)}>
          <div className="space-y-3">
            {historyLoading ? <HistorySkeleton /> : null}
            {!historyLoading && historyItems.length === 0 ? (
              <EmptyState message="No sent notifications found yet." icon={History} />
            ) : null}
            {!historyLoading && historyItems.length > 0 ? (
              <div className="max-h-[28rem] space-y-3 overflow-auto pr-1">
                {historyItems.map((item) => (
                  <div key={item._id} className="rounded-2xl border border-[#D8E2F0] bg-[#F8FAFD] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#0F1730]">{item.title || 'Untitled notification'}</p>
                        <p className="mt-1 text-xs text-[#5B6489]">{formatRecipientType(item.recipientType)}</p>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                        Sent
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#4D597E]">{item.message || 'No message available.'}</p>
                    <p className="mt-3 text-xs text-[#5B6489]">
                      {item.sentDate ? new Date(item.sentDate).toLocaleString('en-IN') : 'Recently'}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </Modal>
      ) : null}

      {draftsOpen ? (
        <Modal title="Saved Drafts" onClose={() => setDraftsOpen(false)}>
          <div className="space-y-3">
            {draftsLoading ? <HistorySkeleton /> : null}
            {!draftsLoading && draftItems.length === 0 ? (
              <EmptyState message="No saved drafts found." icon={PencilLine} />
            ) : null}
            {!draftsLoading && draftItems.length > 0 ? (
              <div className="max-h-[28rem] space-y-3 overflow-auto pr-1">
                {draftItems.map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => loadDraft(item)}
                    className="block w-full rounded-2xl border border-[#D8E2F0] bg-[#F8FAFD] p-4 text-left transition hover:-translate-y-0.5 hover:bg-[#F3F8FF] hover:shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#0F1730]">{item.title || 'Untitled draft'}</p>
                      <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                        Draft
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#4D597E]">
                      {item.subject || 'No subject'} · {formatRecipientType(item.recipientType)}
                    </p>
                    <p className="mt-2 text-xs text-[#5B6489]">Click to load this draft into the composer.</p>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </Modal>
      ) : null}

      {previewOpen ? (
        <Modal title="Notification Preview" onClose={() => setPreviewOpen(false)}>
          <div className="space-y-3 text-sm text-[#0F1730]">
            <PreviewRow label="Title" value={composer.title || 'Untitled notification'} />
            <PreviewRow label="Subject" value={composer.subject || 'No subject'} />
            <PreviewRow label="Recipient" value={recipientLabel} />
            <div className="rounded-2xl bg-[#F7F8FC] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489]">Message</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#162142]">
                {composer.message || 'No message written yet.'}
              </p>
            </div>
          </div>
        </Modal>
      ) : null}

      {confirmOpen ? (
        <Modal title="Send Notification" onClose={() => setConfirmOpen(false)}>
          <div className="space-y-4">
            <p className="text-sm leading-6 text-[#4D597E]">
              This will send the notification to {recipientLabel.toLowerCase()}. Please confirm before continuing.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-2xl border border-[#D8E2F0] px-4 py-2.5 text-sm font-semibold text-[#0F1730] transition hover:bg-[#F7F9FC]"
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
      <span className="mb-2 block text-sm font-semibold text-[#162142]">{label}</span>
      {children}
    </label>
  );
}

function StatusBadge({ status }) {
  const tone =
    status === 'sent'
      ? 'bg-emerald-500/15 text-emerald-700'
      : status === 'failed'
        ? 'bg-rose-500/15 text-rose-700'
        : 'bg-amber-500/15 text-amber-700';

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
    <div className="flex flex-col gap-3 border-t border-[#EEF1F7] px-1 pt-3.5 text-sm text-[#4D597E] md:flex-row md:items-center md:justify-between">
      <span>
        Showing page {pagination.page} of {pagination.pages}. Total notifications: {pagination.total}.
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={pagination.page <= 1}
          onClick={() => onPageChange(Math.max(1, pagination.page - 1))}
          className="rounded-2xl border border-[#D8E2F0] px-4 py-2 font-semibold transition hover:bg-[#F7F9FC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <button
          type="button"
          disabled={pagination.page >= pagination.pages}
          onClick={() => onPageChange(Math.min(pagination.pages, pagination.page + 1))}
          className="rounded-2xl border border-[#D8E2F0] px-4 py-2 font-semibold transition hover:bg-[#F7F9FC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function PreviewRow({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#F7F8FC] px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489]">{label}</p>
      <p className="mt-1 text-sm font-semibold text-[#162142]">{value}</p>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#07111F]/50 px-4 py-6">
      <div className="w-full max-w-2xl rounded-[28px] border border-[#D8E2F0] bg-white p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-xl font-black text-[#0F1730]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#5B6489] transition hover:bg-[#F1F4FB] hover:text-[#0F1730]"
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
    <div className="rounded-[24px] border border-dashed border-[#D8E2F0] bg-[#F8FAFD] px-4 py-10 text-center text-sm text-[#5B6489]">
      {Icon ? <Icon className="mx-auto mb-3" size={22} /> : null}
      {message}
    </div>
  );
}

function HistorySkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="h-14 rounded-2xl bg-[#F2F4FA]" />
      ))}
    </div>
  );
}
