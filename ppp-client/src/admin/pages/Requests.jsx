import { useEffect, useState } from 'react';
import adminApi from '../services/adminService';
import Modal from '../../components/common/Modal';
import { toast } from 'react-hot-toast';
import Card from '../../components/common/Card';

const STATUS_COLORS = {
  open:        'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  in_progress: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  resolved:    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  closed:      'bg-[#E2E6F0] text-[#8890A8] dark:bg-[#272A38] dark:text-[#8890A8]',
};

export default function Requests() {
  const [items,     setItems]     = useState([]);
  const [replyOpen, setReplyOpen] = useState(false);
  const [active,    setActive]    = useState(null);
  const [message,   setMessage]   = useState('');
  const [sending,   setSending]   = useState(false);

  const load = async () => {
    try {
      const r = await adminApi.get('/support');
      setItems(r.data.tickets || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load support tickets');
    }
  };

  useEffect(() => { load(); }, []);

  const openReply = (it) => {
    setActive(it);
    setMessage('');
    setReplyOpen(true);
  };

  const sendReply = async () => {
    if (!message.trim()) return;
    setSending(true);
    try {
      await adminApi.post(`/support/${active._id}/reply`, { message });
      toast.success('Reply sent');
      setReplyOpen(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to send reply');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Support Tickets</h1>
        <p className="text-sm text-muted">Replies are sent by email to the user.</p>
      </div>

      {items.length === 0 ? (
        <div className="text-sm text-[#8890A8] py-10 text-center border border-dashed rounded-2xl">
          No open support tickets.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map(it => (
            <Card key={it._id} className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">{it.subject}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[it.status] || STATUS_COLORS.open}`}>
                      {(it.status || 'open').replace('_', ' ')}
                    </span>
                  </div>
                  <div className="text-xs text-muted mt-0.5">
                    {it.userName} — {it.userEmail} · {new Date(it.createdAt).toLocaleString()}
                  </div>
                  <p className="mt-2 text-sm text-[#3d4468]">{it.message}</p>
                </div>
                <button onClick={() => openReply(it)} className="btn btn-primary flex-shrink-0">Reply</button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={replyOpen} onClose={() => setReplyOpen(false)} title="Reply to user">
        <div className="space-y-4">
          <div className="text-sm text-[#3d4468]">
            <div className="font-semibold">Replying to:</div>
            <div>{active?.userName} — {active?.userEmail}</div>
            <div className="text-xs text-[#8890A8] mt-1">Submitted at {active ? new Date(active.createdAt).toLocaleString() : ''}</div>
          </div>

          <div className="rounded-2xl border border-[#E2E6F0] bg-[#F8F9FF] dark:bg-[#13131f] dark:border-[#272A38] p-4">
            <div className="text-xs uppercase tracking-[0.18em] text-[#5B6489] mb-1">Subject</div>
            <div className="text-sm font-semibold text-[#1e2340] dark:text-[#c8cce0]">{active?.subject}</div>
            <div className="text-xs uppercase tracking-[0.18em] text-[#5B6489] mt-3 mb-1">User message</div>
            <div className="text-sm text-[#1e2340] dark:text-[#c8cce0] whitespace-pre-wrap">{active?.message}</div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111827] mb-2">Your reply</label>
            <textarea
              className="w-full p-3 border rounded-xl bg-white dark:bg-[#0f172a] dark:border-[#272A38] focus:outline-none"
              rows={6}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Write your response here..."
            />
          </div>

          <div className="mt-3 flex justify-end gap-2">
            <button onClick={() => setReplyOpen(false)} className="btn">Cancel</button>
            <button onClick={sendReply} disabled={sending} className="btn btn-primary">
              {sending ? 'Sending…' : 'Send reply'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
