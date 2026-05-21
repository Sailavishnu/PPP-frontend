import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useNotificationStore } from '../../store/notificationStore';

const KIND_ICON  = { message: '💬', reply: '🗨️', like: '❤️', system: '🔔' };
const KIND_BADGE = { message: 'accent', reply: 'info', like: 'danger', system: 'warning' };

function timeAgo(iso) {
  const d = (Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 60)        return 'just now';
  if (d < 3600)      return `${Math.floor(d / 60)}m ago`;
  if (d < 86400)     return `${Math.floor(d / 3600)}h ago`;
  if (d < 86400 * 7) return `${Math.floor(d / 86400)}d ago`;
  return new Date(iso).toLocaleDateString();
}

export default function Notifications() {
  const items       = useNotificationStore(s => s.items);
  const unread      = useNotificationStore(s => s.unread);
  const sync        = useNotificationStore(s => s.sync);
  const markRead    = useNotificationStore(s => s.markRead);
  const markAllRead = useNotificationStore(s => s.markAllRead);
  const navigate    = useNavigate();

  useEffect(() => { sync(); }, [sync]);

  function open(n) {
    if (!n.read) markRead(n.id);
    if (n.targetUrl) navigate(n.targetUrl);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Notifications</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">{unread} unread</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="text-sm text-indigo-500 hover:text-indigo-600 font-medium">
            Mark all read
          </button>
        )}
      </div>

      <Card className="overflow-hidden">
        {items.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-[#8890A8]">No notifications yet.</div>
        ) : (
          <div className="divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
            {items.map(n => (
              <button key={n.id} onClick={() => open(n)}
                className={`w-full flex items-start gap-4 px-5 py-4 text-left hover:bg-[#F8F9FC] dark:hover:bg-[#0C0E14] transition-colors ${!n.read ? 'bg-indigo-50/30 dark:bg-indigo-900/5' : ''}`}>
                <div className="text-2xl flex-shrink-0">{KIND_ICON[n.kind] || '🔔'}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-medium text-sm text-[#07090f] dark:text-[#F0F2FF]">{n.title}</div>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mt-1.5"/>}
                  </div>
                  {n.body && <div className="text-sm text-[#1e2340] dark:text-[#9096B0] mt-0.5 line-clamp-2">{n.body}</div>}
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">{timeAgo(n.createdAt)}</div>
                </div>
                <Badge variant={KIND_BADGE[n.kind] || 'info'}>{n.kind}</Badge>
              </button>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
