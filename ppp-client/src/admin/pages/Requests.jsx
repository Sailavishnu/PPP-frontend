import { useEffect, useState } from 'react';
import adminApi from '../services/adminService';
import Modal from '../../components/common/Modal';
import { toast } from 'react-hot-toast';
import Card from '../../components/common/Card';

export default function Requests() {
  const [items, setItems] = useState([]);
  const [replyOpen, setReplyOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [message, setMessage] = useState('');

  const load = async () => {
    try {
      const r = await adminApi.get('/requests');
      setItems(r.data.items || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load requests');
    }
  };

  useEffect(() => { load(); }, []);

  const openReply = (it) => {
    setActive(it);
    setMessage('');
    setReplyOpen(true);
  };

  const sendReply = async () => {
    try {
      await adminApi.post(`/requests/${active._id}/reply`, { message });
      toast.success('Reply sent and request removed');
      setReplyOpen(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to send reply');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">User Requests</h1>
        <p className="text-sm text-muted">Replies are sent by email; requests are deleted after reply.</p>
      </div>

      <div className="space-y-3">
        {items.map(it => (
          <Card key={it._id} className="p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{it.userName} — {it.userEmail}</div>
                <div className="text-sm text-muted">{new Date(it.createdAt).toLocaleString()}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openReply(it)} className="btn btn-primary">Reply & remove</button>
              </div>
            </div>
            <p className="mt-2 text-sm text-[#3d4468]">{it.message}</p>
          </Card>
        ))}
      </div>

      <Modal open={replyOpen} onClose={() => setReplyOpen(false)} title="Reply to user">
        <div className="space-y-4">
          <div className="text-sm text-[#3d4468]">
            <div className="font-semibold">Replying to:</div>
            <div>{active?.userName} — {active?.userEmail}</div>
            <div className="text-xs text-[#8890A8] mt-1">Requested at {active ? new Date(active.createdAt).toLocaleString() : ''}</div>
          </div>

          <div className="rounded-2xl border border-[#E2E6F0] bg-[#F8F9FF] dark:bg-[#13131f] dark:border-[#272A38] p-4">
            <div className="text-xs uppercase tracking-[0.18em] text-[#5B6489] mb-2">User request</div>
            <div className="text-sm text-[#1e2340] dark:text-[#c8cce0] whitespace-pre-wrap">{active?.message}</div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111827] mb-2">Your reply</label>
            <textarea className="w-full p-3 border rounded-xl bg-white dark:bg-[#0f172a] dark:border-[#272A38] focus:outline-none" rows={6} value={message} onChange={e => setMessage(e.target.value)} placeholder="Write your response here..." />
          </div>

          <div className="mt-3 flex justify-end gap-2">
            <button onClick={() => setReplyOpen(false)} className="btn">Cancel</button>
            <button onClick={sendReply} className="btn btn-primary">Send reply</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
