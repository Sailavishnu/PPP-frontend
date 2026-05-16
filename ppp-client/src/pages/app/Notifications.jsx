import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';

const typeIcon = { streak: '🔥', sr: '🔄', friend: '👥', tip: '💡', drive: '🏢' };
const typeBadge = { streak: 'warning', sr: 'info', friend: 'accent', tip: 'success', drive: 'danger' };

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Notifications</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">{MOCK_NOTIFICATIONS.filter(n => !n.read).length} unread</p>
        </div>
        <button className="text-sm text-indigo-500 hover:text-indigo-600 font-medium">Mark all read</button>
      </div>

      <Card className="overflow-hidden">
        <div className="divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
          {MOCK_NOTIFICATIONS.map(n => (
            <div key={n.id} className={`flex items-start gap-4 px-5 py-4 hover:bg-[#F8F9FC] dark:hover:bg-[#0C0E14] transition-colors ${!n.read ? 'bg-indigo-50/30 dark:bg-indigo-900/5' : ''}`}>
              <div className="text-2xl">{typeIcon[n.type]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-medium text-sm text-[#07090f] dark:text-[#F0F2FF]">{n.title}</div>
                  {!n.read && <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mt-1.5"/>}
                </div>
                <div className="text-sm text-[#1e2340] dark:text-[#9096B0] mt-0.5">{n.body}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">{n.time}</div>
              </div>
              <Badge variant={typeBadge[n.type]}>{n.type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
