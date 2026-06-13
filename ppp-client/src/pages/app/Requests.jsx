import { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/common/Card';
import { toast } from 'react-hot-toast';

export default function Requests() {
  const [message, setMessage] = useState('');
  const [mine, setMine] = useState([]);

  const load = async () => {
    try {
      const r = await api.get('/requests');
      setMine(r.data.items || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load your requests');
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async () => {
    try {
      await api.post('/requests', { message });
      toast.success('Request sent to admin');
      setMessage('');
      load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to send request');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Requests</h1>
        <p className="text-sm text-muted">Ask the admin team for help — replies will be sent by email.</p>
      </div>

      <Card className="p-4">
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} className="w-full p-2 border rounded" placeholder="What would you like the admins to do for you?" />
        <div className="mt-3 flex justify-end">
          <button onClick={submit} className="btn btn-primary">Send request</button>
        </div>
      </Card>

      <div>
        <h2 className="text-lg font-semibold">Your requests</h2>
        <div className="mt-3 space-y-3">
          {mine.map(r => (
            <Card key={r._id} className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{r.userName}</div>
                  <div className="text-sm text-muted">{new Date(r.createdAt).toLocaleString()}</div>
                </div>
              </div>
              <p className="mt-2 text-sm text-[#3d4468]">{r.message}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
