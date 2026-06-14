import { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/common/Card';
import { toast } from 'react-hot-toast';

const CATEGORIES = [
  { value: 'general_feedback',   label: 'General Feedback' },
  { value: 'bug_report',         label: 'Bug Report' },
  { value: 'feature_request',    label: 'Feature Request' },
  { value: 'account_issue',      label: 'Account Issue' },
  { value: 'placement_guidance', label: 'Placement Guidance' },
];

const STATUS_COLORS = {
  open:        'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  in_progress: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  resolved:    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  closed:      'bg-[#E2E6F0] text-[#8890A8] dark:bg-[#272A38] dark:text-[#8890A8]',
};

export default function Requests() {
  const [category, setCategory] = useState('general_feedback');
  const [subject,  setSubject]  = useState('');
  const [message,  setMessage]  = useState('');
  const [mine,     setMine]     = useState([]);
  const [loading,  setLoading]  = useState(false);

  const load = async () => {
    try {
      const r = await api.get('/support');
      setMine(r.data.tickets || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load your support tickets');
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!subject.trim() || !message.trim()) {
      toast.error('Please fill in subject and message');
      return;
    }
    setLoading(true);
    try {
      await api.post('/support', { category, subject, message });
      toast.success('Support ticket sent — we\'ll reply by email');
      setSubject('');
      setMessage('');
      load();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || 'Failed to send ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Support</h1>
        <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mt-1">Ask the admin team for help — replies will be sent by email.</p>
      </div>

      <Card className="p-6 space-y-4">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">New Support Ticket</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#3d4468] dark:text-[#8890A8] mb-1">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500"
            >
              {CATEGORIES.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#3d4468] dark:text-[#8890A8] mb-1">Subject</label>
            <input
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="Brief subject line"
              maxLength={180}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-[#3d4468] dark:text-[#8890A8] mb-1">Message</label>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            rows={5}
            maxLength={5000}
            placeholder="Describe your issue in detail..."
            className="w-full px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 resize-none"
          />
        </div>
        <div className="flex justify-end">
          <button
            onClick={submit}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors disabled:opacity-60"
          >
            {loading ? 'Sending…' : 'Send Ticket'}
          </button>
        </div>
      </Card>

      <div>
        <h2 className="text-lg font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3">Your Tickets</h2>
        {mine.length === 0 ? (
          <div className="text-sm text-[#8890A8] py-8 text-center border border-dashed border-[#E2E6F0] dark:border-[#272A38] rounded-2xl">
            No tickets yet. Create one above if you need help.
          </div>
        ) : (
          <div className="space-y-3">
            {mine.map(t => (
              <Card key={t._id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{t.subject}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[t.status] || STATUS_COLORS.open}`}>
                        {(t.status || 'open').replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-xs text-[#8890A8] mt-0.5">
                      {CATEGORIES.find(c => c.value === t.category)?.label || t.category} · {new Date(t.createdAt).toLocaleString()}
                    </div>
                    <p className="text-sm text-[#3d4468] dark:text-[#c8cce0] mt-2 leading-relaxed">{t.message}</p>
                  </div>
                </div>
                {t.replies?.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[#E2E6F0] dark:border-[#272A38] space-y-2">
                    {t.replies.map((r, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-xs font-semibold text-indigo-500 flex-shrink-0">Admin:</span>
                        <p className="text-xs text-[#1e2340] dark:text-[#c8cce0]">{r.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
