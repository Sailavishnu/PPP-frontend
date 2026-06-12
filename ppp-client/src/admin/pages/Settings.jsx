import {
  AlertCircle,
  Bell,
  History,
  LoaderCircle,
  RefreshCw,
  Save,
  ShieldAlert,
  Settings as SettingsIcon,
  MailPlus,
  X,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  getAdminHistory,
  getSettings,
  resetSettings,
  saveGeneralSettings,
  saveMaintenanceSettings,
  saveNotificationSettings,
} from '../services/adminService';

const tabs = [
  { key: 'general', label: 'General', icon: SettingsIcon },
  { key: 'notification', label: 'Notification Settings', icon: Bell },
  { key: 'maintenance', label: 'Maintenance', icon: ShieldAlert },
  { key: 'history', label: 'Admin History', icon: History },
];

const fallbackSettings = {
  general: {
    platformName: 'PPP',
    supportEmail: '',
    contactEmail: '',
    footerText: '',
  },
  notification: {
    senderName: 'PPP Team',
    senderEmail: '',
    replyToEmail: '',
    emailFooter: '',
  },
  maintenance: {
    enabled: false,
    message: 'PPP is currently under maintenance. Please check back later.',
  },
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [, setSettings] = useState(fallbackSettings);
  const [history, setHistory] = useState([]);
  const [historyPagination, setHistoryPagination] = useState({ total: 0, page: 1, pages: 1, limit: 20 });
  const [historyFilters, setHistoryFilters] = useState({ search: '', module: '', page: 1 });
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const [generalForm, setGeneralForm] = useState(fallbackSettings.general);
  const [notificationForm, setNotificationForm] = useState(fallbackSettings.notification);
  const [maintenanceForm, setMaintenanceForm] = useState(fallbackSettings.maintenance);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHistoryFilters((current) => ({ ...current, search: searchInput.trim(), page: 1 }));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let alive = true;

    async function fetchSettings() {
      setLoading(true);
      setError('');

      try {
        const response = await getSettings();
        if (!alive) return;

        const next = {
          general: { ...fallbackSettings.general, ...(response.general || {}) },
          notification: { ...fallbackSettings.notification, ...(response.notification || {}) },
          maintenance: { ...fallbackSettings.maintenance, ...(response.maintenance || {}) },
        };

        setSettings(next);
        setGeneralForm(next.general);
        setNotificationForm(next.notification);
        setMaintenanceForm(next.maintenance);
      } catch {
        if (alive) setError('Failed to load settings.');
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchSettings();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;

    async function fetchHistory() {
      if (activeTab !== 'history') return;
      setHistoryLoading(true);

      try {
        const response = await getAdminHistory({
          page: historyFilters.page,
          limit: historyPagination.limit || 20,
          search: historyFilters.search,
          module: historyFilters.module || undefined,
        });

        if (!alive) return;
        setHistory(response.history || []);
        setHistoryPagination(response.pagination || { total: 0, page: 1, pages: 1, limit: 20 });
      } catch {
        if (alive) setHistory([]);
      } finally {
        if (alive) setHistoryLoading(false);
      }
    }

    fetchHistory();
    return () => {
      alive = false;
    };
  }, [activeTab, historyFilters.page, historyFilters.search, historyFilters.module, historyPagination.limit]);

  const emailPreview = useMemo(
    () => ({
      subject: `${generalForm.platformName || 'PPP'} Platform Update`,
      body: `Hello,\n\nThis is a sample email from ${notificationForm.senderName || 'PPP Team'}.\n\n${notificationForm.emailFooter || generalForm.footerText || 'Regards,\nPPP Team'}`,
    }),
    [generalForm.footerText, generalForm.platformName, notificationForm.emailFooter, notificationForm.senderName]
  );

  async function handleSave(section) {
    setSaving(true);
    try {
      if (section === 'general') {
        const response = await saveGeneralSettings(generalForm);
        setSettings((current) => ({ ...current, general: response.settings.general || generalForm }));
      } else if (section === 'notification') {
        const response = await saveNotificationSettings(notificationForm);
        setSettings((current) => ({ ...current, notification: response.settings.notification || notificationForm }));
      } else if (section === 'maintenance') {
        const response = await saveMaintenanceSettings({
          enabled: maintenanceForm.enabled,
          message: maintenanceForm.message,
        });
        setSettings((current) => ({ ...current, maintenance: response.settings.maintenance || maintenanceForm }));
      }
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    if (!window.confirm('Reset all admin settings to defaults?')) return;
    setResetting(true);
    try {
      const response = await resetSettings();
      const next = {
        general: { ...fallbackSettings.general, ...(response.settings.general || {}) },
        notification: { ...fallbackSettings.notification, ...(response.settings.notification || {}) },
        maintenance: { ...fallbackSettings.maintenance, ...(response.settings.maintenance || {}) },
      };
      setSettings(next);
      setGeneralForm(next.general);
      setNotificationForm(next.notification);
      setMaintenanceForm(next.maintenance);
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || 'Unable to reset settings.');
    } finally {
      setResetting(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
              Platform Administration
            </p>
            <h1 className="mt-1 text-3xl font-black text-[#0F1730] dark:text-white">Settings</h1>
            <p className="mt-2 text-sm text-[#4D597E] dark:text-[#B9C3F5]">
              Manage platform defaults, notification delivery, maintenance mode, and the audit trail.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            disabled={resetting}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/60 px-4 py-2.5 text-sm font-bold text-[#0F1730] transition hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-70 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            {resetting ? <LoaderCircle className="animate-spin" size={16} /> : <RefreshCw size={16} />}
            Reset Settings
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={[
                'inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition',
                activeTab === key
                  ? 'bg-[#111C45] text-white shadow-lg shadow-indigo-500/20'
                  : 'border border-white/30 bg-white/60 text-[#0F1730] hover:bg-white/85 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10',
              ].join(' ')}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </section>

      {loading ? <LoadingState /> : null}
      {!loading && error ? <ErrorState message={error} /> : null}

      {!loading && !error && activeTab === 'general' ? (
        <SettingsCard title="General Settings" description="Platform branding and contact information.">
          <div className="grid gap-3 md:grid-cols-2">
            <Input label="Platform Name" value={generalForm.platformName} onChange={(value) => setGeneralForm((current) => ({ ...current, platformName: value }))} />
            <Input label="Support Email" value={generalForm.supportEmail} onChange={(value) => setGeneralForm((current) => ({ ...current, supportEmail: value }))} type="email" />
            <Input label="Contact Email" value={generalForm.contactEmail} onChange={(value) => setGeneralForm((current) => ({ ...current, contactEmail: value }))} type="email" />
            <Input label="Footer Text" value={generalForm.footerText} onChange={(value) => setGeneralForm((current) => ({ ...current, footerText: value }))} />
          </div>
          <ActionRow saving={saving} onSave={() => handleSave('general')} />
        </SettingsCard>
      ) : null}

      {!loading && !error && activeTab === 'notification' ? (
        <SettingsCard title="Notification Settings" description="Control email sender details and template footer text.">
          <div className="grid gap-3 md:grid-cols-2">
            <Input label="Sender Name" value={notificationForm.senderName} onChange={(value) => setNotificationForm((current) => ({ ...current, senderName: value }))} />
            <Input label="Sender Email" value={notificationForm.senderEmail} onChange={(value) => setNotificationForm((current) => ({ ...current, senderEmail: value }))} type="email" />
            <Input label="Reply-To Email" value={notificationForm.replyToEmail} onChange={(value) => setNotificationForm((current) => ({ ...current, replyToEmail: value }))} type="email" />
            <Input label="Email Footer" value={notificationForm.emailFooter} onChange={(value) => setNotificationForm((current) => ({ ...current, emailFooter: value }))} />
          </div>
          <div className="mt-4 rounded-[24px] border border-white/20 bg-white/45 p-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">Preview Email</p>
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 px-3 py-2 text-sm font-semibold text-[#0F1730] transition hover:bg-white/70 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
              >
                <MailPlus size={15} />
                View Preview
              </button>
            </div>
            <p className="mt-3 text-sm font-semibold text-[#0F1730] dark:text-white">{notificationForm.senderName || 'PPP Team'}</p>
            <p className="mt-1 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{notificationForm.emailFooter || generalForm.footerText || 'No footer configured.'}</p>
          </div>
          <ActionRow saving={saving} onSave={() => handleSave('notification')} />
        </SettingsCard>
      ) : null}

      {!loading && !error && activeTab === 'maintenance' ? (
        <SettingsCard title="Maintenance Mode" description="Pause access to the main platform while keeping admin access available.">
          <label className="flex items-center justify-between gap-4 rounded-[24px] border border-white/20 bg-white/45 px-4 py-3 dark:border-white/10 dark:bg-white/5">
            <div>
              <p className="text-sm font-semibold text-[#0F1730] dark:text-white">Enable Maintenance Mode</p>
              <p className="mt-1 text-sm text-[#4D597E] dark:text-[#B9C3F5]">Users will see the maintenance message instead of the public app.</p>
            </div>
            <input
              type="checkbox"
              checked={maintenanceForm.enabled}
              onChange={(event) => setMaintenanceForm((current) => ({ ...current, enabled: event.target.checked }))}
              className="h-5 w-5 rounded border-[#D7DCEF] text-[#111C45] focus:ring-[#111C45]"
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-semibold text-[#162142] dark:text-[#E7EBFF]">Maintenance Message</span>
            <textarea
              value={maintenanceForm.message}
              onChange={(event) => setMaintenanceForm((current) => ({ ...current, message: event.target.value }))}
              rows={5}
              className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </label>

          <ActionRow saving={saving} onSave={() => handleSave('maintenance')} />
        </SettingsCard>
      ) : null}

      {!loading && !error && activeTab === 'history' ? (
        <SettingsCard title="Admin History" description="Search and review security-sensitive admin actions.">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <label className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#5B6489] dark:text-[#9096B0]" size={14} />
              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search history"
                className="w-full rounded-2xl border border-[#D7DCEF] bg-white py-2.5 pl-9 pr-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </label>

            <select
              value={historyFilters.module}
              onChange={(event) => setHistoryFilters((current) => ({ ...current, module: event.target.value, page: 1 }))}
              className="rounded-2xl border border-[#D7DCEF] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <option value="">All Modules</option>
              <option value="authentication">Authentication</option>
              <option value="users">Users</option>
              <option value="support">Support</option>
              <option value="notifications">Notifications</option>
              <option value="settings">Settings</option>
              <option value="general">General</option>
            </select>
          </div>

          {historyLoading ? <HistorySkeleton /> : null}
          {!historyLoading && history.length === 0 ? (
            <EmptyState message="No admin history entries found." />
          ) : null}

          {!historyLoading && history.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-[#F7F8FC] dark:bg-white/5">
                    <tr>
                      {['Admin Email', 'Action', 'Module', 'Timestamp'].map((heading) => (
                        <th key={heading} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5B6489] dark:text-[#9096B0]">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((entry) => (
                      <tr key={entry._id} className="border-t border-[#EEF1F7] dark:border-white/10">
                        <td className="px-4 py-3.5 text-sm font-semibold text-[#0F1730] dark:text-white">{entry.adminEmail || 'Unknown'}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{entry.action}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{entry.module || 'general'}</td>
                        <td className="px-4 py-3.5 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{new Date(entry.createdAt).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <PaginationBar pagination={historyPagination} onPageChange={(page) => setHistoryFilters((current) => ({ ...current, page }))} />
            </>
          ) : null}
        </SettingsCard>
      ) : null}

      {previewOpen ? (
        <Modal title="Email Preview" onClose={() => setPreviewOpen(false)}>
          <div className="space-y-3 text-sm">
            <div className="rounded-2xl bg-[#F7F8FC] p-4 dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">Subject</p>
              <p className="mt-2 font-semibold text-[#0F1730] dark:text-white">{emailPreview.subject}</p>
            </div>
            <div className="rounded-2xl bg-[#F7F8FC] p-4 dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">Body</p>
              <pre className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#162142] dark:text-[#E7EBFF]">{emailPreview.body}</pre>
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

function SettingsCard({ title, description, children }) {
  return (
    <section className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
      <div className="mb-4">
        <h2 className="text-xl font-black text-[#0F1730] dark:text-white">{title}</h2>
        <p className="mt-1 text-sm text-[#4D597E] dark:text-[#B9C3F5]">{description}</p>
      </div>
      {children}
    </section>
  );
}

function Input({ label, value, onChange, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#162142] dark:text-[#E7EBFF]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-[#D7DCEF] bg-white px-4 py-3 text-sm font-medium text-[#0F1730] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
      />
    </label>
  );
}

function ActionRow({ saving, onSave }) {
  return (
    <div className="mt-4 flex justify-end">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-2xl bg-[#111C45] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#18265D] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {saving ? <LoaderCircle className="animate-spin" size={16} /> : <Save size={16} />}
        Save Changes
      </button>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-10 text-center shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
      <LoaderCircle className="mx-auto animate-spin text-[#111C45]" size={26} />
      <p className="mt-4 text-sm font-semibold text-[#4D597E] dark:text-[#B9C3F5]">Loading settings...</p>
    </div>
  );
}

function ErrorState({ message }) {
  return (
    <div className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-10 text-center shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
      <AlertCircle className="mx-auto text-rose-500" size={28} />
      <p className="mt-4 text-base font-semibold text-rose-600 dark:text-rose-300">{message}</p>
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

function HistorySkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="h-14 rounded-2xl bg-[#F2F4FA] dark:bg-white/5" />
      ))}
    </div>
  );
}

function PaginationBar({ pagination, onPageChange }) {
  return (
    <div className="flex flex-col gap-3 border-t border-[#EEF1F7] px-1 pt-3.5 text-sm text-[#4D597E] dark:border-white/10 dark:text-[#B9C3F5] md:flex-row md:items-center md:justify-between">
      <span>
        Showing page {pagination.page} of {pagination.pages}. Total history entries: {pagination.total}.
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
