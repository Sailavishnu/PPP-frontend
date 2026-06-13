import { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/common/Card';
import { toast } from 'react-hot-toast';

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');

  const load = async () => {
    try {
      const r = await api.get('/reviews');
      setReviews(r.data.items || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load reviews');
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!message || message.trim().length === 0) return toast.error('Please write something');
    try {
      await api.post('/reviews', { message });
      toast.success('Review posted');
      setMessage('');
      setEditing(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || 'Failed to post');
    }
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex items-start">
        <div className="flex-1">
          <h1 className="text-2xl font-bold">Reviews</h1>
          <p className="text-sm text-[#3d4468] mt-1">User-submitted reviews (visible to everyone).</p>
        </div>
        <div className="ml-4">
          <button
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600 text-white font-semibold shadow-lg hover:brightness-105 transform hover:-translate-y-0.5 transition-all duration-150"
            style={{ boxShadow: '0 6px 20px rgba(99,102,241,0.35)' }}
          >
            Add review
          </button>
        </div>
      </div>

      {editing && (
        <Card className="p-4 glass border">
          <div className="grid grid-cols-1 gap-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-sm resize-none"
              placeholder="Share your review..."
            />
            <div className="flex justify-end gap-3">
              <button onClick={() => { setEditing(false); setMessage(''); }} className="px-4 py-2 rounded-md border">Cancel</button>
              <button onClick={submit} className="px-4 py-2 rounded-md bg-indigo-600 text-white font-semibold shadow hover:brightness-105">Post</button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {reviews.map(r => (
          <Card key={r._id} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold text-sm">{r.userName}</div>
                <div className="text-xs text-[#3d4468] mt-1">{new Date(r.createdAt).toLocaleString()}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-[#3d4468]">{r.message}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
