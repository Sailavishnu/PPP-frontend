import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Mail,
  MessageSquareText,
  RefreshCw,
  Send,
  Save,
  User,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Modal from '../../components/common/Modal';
import {
  getSupportTicketById,
  getSupportTickets,
  replyToSupportTicket,
  updateSupportTicket,
} from '../services/adminService';

const STATUS_OPTIONS = ['open', 'in_progress', 'resolved', 'rejected'];
const CATEGORY_LABELS = {
  bug_report: 'Bug Report',
  feature_request: 'Feature Request',
  general_feedback: 'General Feedback',
  account_issue: 'Account Issue',
  placement_guidance: 'Placement Guidance',
};

export default function Support() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [tickets, setTickets] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [filters, setFilters] = useState({ search: '', status: '', category: '', page: 1 });
  const [searchInput, setSearchInput] = useState('');
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState('');
  const [activeTicket, setActiveTicket] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [status, setStatus] = useState('open');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilters((current) => ({ ...current, search: searchInput.trim(), page: 1 }));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let alive = true;

    async function fetchTickets() {
      setListLoading(true);
      setListError('');

      try {
        const response = await getSupportTickets({
          page: filters.page,
          limit: 20,
          search: filters.search,
          status: filters.status,
          category: filters.category,
        });
        if (!alive) return;
        setTickets(response.tickets || []);
        setPagination(response.pagination || { total: 0, page: 1, pages: 1 });
      } catch {
        if (alive) setListError('Failed to load support tickets.');
      } finally {
        if (alive) setListLoading(false);
      }
    }

    fetchTickets();
    return () => {
      alive = false;
    };
  }, [filters.page, filters.search, filters.status, filters.category]);

  useEffect(() => {
    if (!id) {
      return;
    }

    let alive = true;

    async function fetchTicket() {
      setDetailLoading(true);
      setDetailError('');
      try {
        const ticket = await getSupportTicketById(id);
        if (!alive) return;
        setActiveTicket(ticket);
        setAdminNotes(ticket.adminNotes || '');
        setStatus(ticket.status || 'open');
      } catch {
        if (alive) setDetailError('Failed to load support ticket.');
      } finally {
        if (alive) setDetailLoading(false);
      }
    }

    fetchTicket();

    return () => {
      alive = false;
    };
  }, [id]);

  const history = useMemo(() => activeTicket?.responseHistory || [], [activeTicket]);
  const ticket = id ? activeTicket : null;

  async function handleUpdateTicket(nextStatus) {
    if (!activeTicket) return;
    setActionLoading(true);
    try {
      const response = await updateSupportTicket(activeTicket._id, {
        status: nextStatus,
        adminNotes,
      });
      setStatus(response.status);
      setActiveTicket((current) => (current ? { ...current, status: response.status, adminNotes } : current));
      setTickets((current) => current.map((ticket) => (
        ticket._id === activeTicket._id ? { ...ticket, status: response.status } : ticket
      )));
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to update ticket.');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleSendReply() {
    if (!activeTicket) return;
    setSending(true);
    try {
      const response = await replyToSupportTicket(activeTicket._id, {
        message: replyText,
        status,
      });
      setActiveTicket((current) => (current ? { ...current, status: response.status, responseHistory: response.replies } : current));
      setTickets((current) => current.map((ticket) => (
        ticket._id === activeTicket._id ? { ...ticket, status: response.status } : ticket
      )));
      setReplyText('');
      setReplyOpen(false);
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to send reply.');
    } finally {
      setSending(false);
    }
  }

  if (listLoading) {
    return <SupportSkeleton />;
  }

  if (!id && listError) {
    return <SupportError message={listError} onRetry={() => window.location.reload()} />;
  }

  return (
    <div className="space-y-4">
      <section className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
              Support & Feedback
            </p>
            <h1 className="mt-1 flex items-center gap-3 text-2xl font-black text-[#0F1730] dark:text-white">
              <MessageSquareText size={24} />
              Requests
            </h1>
            <p className="mt-2 text-sm text-[#4D597E] dark:text-[#B9C3F5]">
              Review user requests, send replies, and keep internal notes tidy.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#18265D]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_repeat(2,auto)]">
          <label className="relative block">
            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by user, email, or subject"
              className="w-full rounded-2xl border border-[#D7DCEF] bg-white py-2.5 pl-4 pr-4 text-sm font-medium text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </label>
          <select
            value={filters.status}
            onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value, page: 1 }))}
            className="rounded-2xl border border-[#D7DCEF] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>{option.replace('_', ' ')}</option>
            ))}
          </select>
          <select
            value={filters.category}
            onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value, page: 1 }))}
            className="rounded-2xl border border-[#D7DCEF] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            <option value="">All Categories</option>
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </section>

      {!ticket ? (
        <section className="overflow-hidden rounded-[26px] border border-[#D7DCEF] bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
          {listError ? <SupportError message={listError} onRetry={() => window.location.reload()} /> : null}
          {!listError && tickets.length === 0 ? <EmptySupport /> : null}

          {tickets.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-[#F7F8FC] dark:bg-white/5">
                    <tr>
                      {['User', 'Email', 'Category', 'Subject', 'Status', 'Created Date'].map((heading) => (
                        <th key={heading} className="px-4 py-3.5 text-left text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((row) => (
                      <tr
                        key={row._id}
                        className="cursor-pointer border-t border-[#EEF1F7] hover:bg-[#F7F8FC] dark:border-white/10 dark:hover:bg-white/5"
                        onClick={() => navigate(`/admin/support/${row._id}`)}
                      >
                        <td className="px-4 py-3.5 text-sm font-semibold text-[#0F1730] dark:text-white">{row.userName}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{row.userEmail}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{CATEGORY_LABELS[row.category] || row.category}</td>
                        <td className="px-4 py-3.5 text-sm text-[#0F1730] dark:text-white">{row.subject}</td>
                        <td className="px-4 py-3.5"><StatusBadge status={row.status} /></td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{new Date(row.createdAt).toLocaleDateString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col gap-3 border-t border-[#EEF1F7] px-4 py-3.5 text-sm text-[#4D597E] dark:border-white/10 dark:text-[#B9C3F5] md:flex-row md:items-center md:justify-between">
                <span>Showing page {pagination.page} of {pagination.pages}. Total requests: {pagination.total}.</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={pagination.page <= 1}
                    onClick={() => setFilters((current) => ({ ...current, page: current.page - 1 }))}
                    className="rounded-2xl border border-white/30 px-4 py-2 font-semibold transition hover:bg-white/45 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/5"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={pagination.page >= pagination.pages}
                    onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))}
                    className="rounded-2xl border border-white/30 px-4 py-2 font-semibold transition hover:bg-white/45 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/5"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </section>
      ) : detailLoading ? (
        <SupportSkeleton />
      ) : detailError ? (
        <SupportError message={detailError} onRetry={() => navigate('/admin/support')} />
      ) : (
        <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
            <div className="flex items-start justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => navigate('/admin/support')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4D597E] transition hover:text-[#111C45] dark:text-[#B9C3F5] dark:hover:text-white"
                >
                  <ArrowLeft size={16} />
                  Back to Support
                </button>
                <h2 className="mt-3 text-2xl font-black text-[#0F1730] dark:text-white">{ticket.requestTitle}</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  <StatusBadge status={status} />
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F8FC] px-3 py-1 text-xs font-bold text-[#4D597E] dark:bg-white/5 dark:text-[#B9C3F5]">
                    <Clock3 size={12} />
                    {new Date(ticket.createdDate).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReplyOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#18265D]"
              >
                <Send size={16} />
                Reply
              </button>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <InfoCard icon={User} label="User" value={ticket.userInformation.name} />
              <InfoCard icon={Mail} label="Email" value={ticket.userInformation.email} />
              <InfoCard icon={ChevronRight} label="Category" value={CATEGORY_LABELS[ticket.category] || ticket.category} />
              <InfoCard icon={Clock3} label="Created" value={new Date(ticket.createdDate).toLocaleString('en-IN')} />
            </div>

            <div className="mt-4 rounded-2xl bg-[#F7F8FC] p-4 dark:bg-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]">Full Message</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#0F1730] dark:text-white">{ticket.fullMessage}</p>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]">
                  Status
                </span>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option.replace('_', ' ')}</option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                disabled={actionLoading}
                onClick={() => handleUpdateTicket(status)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#111C45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#18265D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {actionLoading ? <RefreshCw className="animate-spin" size={16} /> : <CheckCircle2 size={16} />}
                Save Status
              </button>
            </div>
          </article>

          <article className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">Admin Notes</p>
              <textarea
                value={adminNotes}
                onChange={(event) => setAdminNotes(event.target.value)}
                rows={8}
                className="mt-3 w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                placeholder="Add internal notes for this request"
              />
              <button
                type="button"
                onClick={() => handleUpdateTicket(status)}
                className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-white/30 px-4 py-2.5 text-sm font-bold text-[#0F1730] transition hover:bg-white/70 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
              >
                <Save size={16} />
                Save Notes
              </button>
            </div>

            <div className="mt-5 border-t border-[#EEF1F7] pt-4 dark:border-white/10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">Response History</p>
              {history.length === 0 ? (
                <p className="mt-3 text-sm text-[#4D597E] dark:text-[#B9C3F5]">No replies yet.</p>
              ) : (
                <div className="mt-3 space-y-3">
                  {history.map((entry, index) => (
                    <div key={`${entry.sentAt}-${index}`} className="rounded-2xl bg-[#F7F8FC] p-3 dark:bg-white/5">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">
                        {entry.sentBy} · {new Date(entry.sentAt).toLocaleString('en-IN')}
                      </p>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#0F1730] dark:text-white">{entry.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        </section>
      )}

      <Modal open={replyOpen} onClose={() => setReplyOpen(false)} title="Reply to User" size="lg">
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#F7F8FC] p-4 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">Email Preview</p>
            <p className="mt-2 text-sm text-[#0F1730] dark:text-white">Subject: PPP Support Response</p>
            <p className="mt-1 text-xs text-[#4D597E] dark:text-[#B9C3F5]">Reply will be emailed to {ticket?.userInformation.email}</p>
          </div>
          <label className="block">
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]">
              Admin Response
            </span>
            <textarea
              value={replyText}
              onChange={(event) => setReplyText(event.target.value)}
              rows={8}
              className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
              placeholder="Write the response that should be emailed to the user"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setReplyOpen(false)}
              className="rounded-2xl border border-white/30 px-4 py-2.5 text-sm font-bold text-[#0F1730] transition hover:bg-white/70 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={sending}
              onClick={handleSendReply}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#18265D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? <RefreshCw className="animate-spin" size={16} /> : <Send size={16} />}
              Send Reply
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-[#F7F8FC] px-3.5 py-2.5 dark:bg-white/5">
      <div className="flex items-center gap-2">
        <Icon size={14} className="text-[#5B6489] dark:text-[#9096B0]" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]">{label}</p>
      </div>
      <p className="mt-1.5 text-sm font-semibold text-[#0F1730] dark:text-white">{value}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const classes = {
    open: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    in_progress: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
    resolved: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    rejected: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ${classes[status] || classes.open}`}>
      {status.replace('_', ' ')}
    </span>
  );
}

function SupportError({ message, onRetry }) {
  return (
    <div className="p-10 text-center">
      <AlertCircle className="mx-auto text-rose-500" size={28} />
      <p className="mt-4 text-base font-semibold text-rose-600 dark:text-rose-300">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-2xl bg-[#111C45] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#18265D]"
      >
        Retry
      </button>
    </div>
  );
}

function EmptySupport() {
  return <div className="p-10 text-center text-sm text-[#4D597E] dark:text-[#B9C3F5]">No support tickets matched the current filters.</div>;
}

function SupportSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-10 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70" />
      <div className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-10 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70" />
    </div>
  );
}
