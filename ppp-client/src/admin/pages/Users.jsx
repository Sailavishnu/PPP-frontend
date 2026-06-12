import { AlertCircle, Ban, CheckCircle2, Eye, RefreshCw, Search, Users as UsersIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers, reactivateUser, suspendUser } from '../services/adminService';

export default function Users() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [filters, setFilters] = useState({ search: '', status: '', page: 1 });
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyUserId, setBusyUserId] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilters((current) => ({ ...current, search: searchInput.trim(), page: 1 }));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  async function loadUsers() {
    setLoading(true);
    setError('');

    try {
      const response = await getUsers({
        page: filters.page,
        limit: 20,
        search: filters.search,
        status: filters.status || undefined,
      });
      setUsers(response.users || []);
      setPagination(response.pagination || { total: 0, page: 1, pages: 1 });
    } catch {
      setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isActive = true;

    async function fetchUsers() {
      setLoading(true);
      setError('');

      try {
        const response = await getUsers({
          page: filters.page,
          limit: 20,
          search: filters.search,
          status: filters.status || undefined,
        });

        if (!isActive) return;

        setUsers(response.users || []);
        setPagination(response.pagination || { total: 0, page: 1, pages: 1 });
      } catch {
        if (isActive) {
          setError('Failed to load users.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => {
      isActive = false;
    };
  }, [filters.page, filters.search, filters.status]);

  async function handleStatusAction(userId, nextAction) {
    setBusyUserId(userId);

    try {
      if (nextAction === 'suspend') {
        await suspendUser(userId);
        setUsers((current) => current.map((user) => (
          user._id === userId ? { ...user, accountStatus: 'suspended' } : user
        )));
      } else {
        await reactivateUser(userId);
        setUsers((current) => current.map((user) => (
          user._id === userId ? { ...user, accountStatus: 'active' } : user
        )));
      }
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to update user status.');
    } finally {
      setBusyUserId('');
    }
  }

  return (
    <div className="space-y-5">
      <section className="glass rounded-[28px] border border-white/30 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
              User Management
            </p>
            <h1 className="mt-1 flex items-center gap-3 text-2xl font-black text-[#0F1730] dark:text-white">
              <UsersIcon size={24} />
              Users
            </h1>
            <p className="mt-2 text-sm text-[#4D597E] dark:text-[#B9C3F5]">
              Review accounts, open user details, and control account access.
            </p>
          </div>

          <button
            type="button"
            onClick={loadUsers}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#18265D]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
          <label className="relative block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6489] dark:text-[#9096B0]" size={16} />
            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by name or email"
              className="w-full rounded-2xl border border-white/40 bg-white/55 py-3 pl-11 pr-4 text-sm font-medium text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </label>

          <select
            value={filters.status}
            onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value, page: 1 }))}
            className="rounded-2xl border border-white/40 bg-white/55 px-4 py-3 text-sm font-semibold text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </section>

      <section className="glass overflow-hidden rounded-[28px] border border-white/30">
        {loading ? <TableSkeleton /> : null}
        {!loading && error ? <TableError message={error} onRetry={loadUsers} /> : null}
        {!loading && !error && users.length === 0 ? <EmptyUsers /> : null}

        {!loading && !error && users.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-white/40 dark:bg-white/5">
                  <tr>
                    {['Name', 'Email', 'Status', 'Joined Date', 'Actions'].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => {
                    const status = user.accountStatus || 'active';
                    const isBusy = busyUserId === user._id;
                    const isSuspended = status === 'suspended';

                    return (
                      <tr key={user._id} className="border-t border-white/20 align-top dark:border-white/10">
                        <td className="px-5 py-4 text-sm font-semibold text-[#0F1730] dark:text-white">{user.name}</td>
                        <td className="px-5 py-4 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{user.email}</td>
                        <td className="px-5 py-4">
                          <StatusBadge status={status} />
                        </td>
                        <td className="px-5 py-4 text-sm text-[#4D597E] dark:text-[#B9C3F5]">
                          {new Date(user.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => navigate(`/admin/users/${user._id}`)}
                              className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/45 px-3 py-2 text-sm font-semibold text-[#0F1730] transition hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-white"
                            >
                              <Eye size={15} />
                              View Details
                            </button>

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStatusAction(user._id, isSuspended ? 'reactivate' : 'suspend')}
                              className={[
                                'inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60',
                                isSuspended ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700',
                              ].join(' ')}
                            >
                              {isBusy ? <RefreshCw className="animate-spin" size={15} /> : isSuspended ? <CheckCircle2 size={15} /> : <Ban size={15} />}
                              {isSuspended ? 'Reactivate' : 'Suspend'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/20 px-5 py-4 text-sm text-[#4D597E] dark:border-white/10 dark:text-[#B9C3F5] md:flex-row md:items-center md:justify-between">
              <span>
                Showing page {pagination.page} of {pagination.pages}. Total users: {pagination.total}.
              </span>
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
    </div>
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

function TableError({ message, onRetry }) {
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

function EmptyUsers() {
  return (
    <div className="p-10 text-center text-sm text-[#4D597E] dark:text-[#B9C3F5]">
      No users matched the current filters.
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-3 p-5 animate-pulse">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="h-16 rounded-2xl bg-white/35 dark:bg-white/5" />
      ))}
    </div>
  );
}
