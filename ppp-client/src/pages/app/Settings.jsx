import { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { useUsersStore } from '../../store/usersStore';
import { Sun, Moon, Ban } from 'lucide-react';

const TABS = ['Account', 'Preferences', 'Notifications', 'Privacy', 'Blocked', 'Connected'];

export default function Settings() {
  const [tab, setTab] = useState('Account');
  const { theme, setTheme } = useUIStore();
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Settings</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">Manage your account and preferences</p>
      </div>

      <div className="flex gap-2 border-b border-[#E2E6F0] dark:border-[#272A38] overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-all -mb-px whitespace-nowrap ${tab === t ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'Account' && (
        <div className="max-w-lg space-y-4">
          <Card className="p-6">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Profile Information</h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-2xl font-bold">
                {user?.name?.[0] ?? 'U'}
              </div>
              <Button variant="secondary" size="sm">Change Photo</Button>
            </div>
            <div className="space-y-4">
              <Input label="Full Name" defaultValue={user?.name} />
              <Input label="Email" type="email" defaultValue={user?.email} />
              <Input label="College" defaultValue={user?.college} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input label="Branch" defaultValue={user?.branch} />
                <Input label="Target Grad Year" defaultValue={user?.targetGradYear} />
              </div>
              <Button className="w-full">Save Changes</Button>
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Change Password</h2>
            <div className="space-y-3">
              <Input label="Current Password" type="password" placeholder="••••••••"/>
              <Input label="New Password" type="password" placeholder="Min 8 characters"/>
              <Input label="Confirm New Password" type="password" placeholder="••••••••"/>
              <Button variant="secondary" className="w-full">Update Password</Button>
            </div>
          </Card>
          <Card className="p-6 border-red-200 dark:border-red-800">
            <h2 className="font-semibold text-red-600 dark:text-red-400 mb-2">Danger Zone</h2>
            <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-4">Once you delete your account, all progress and data will be permanently lost.</p>
            <Button variant="danger" size="sm">Delete Account</Button>
          </Card>
        </div>
      )}

      {tab === 'Preferences' && (
        <div className="max-w-lg">
          <Card className="p-6 space-y-6">
            <div>
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Theme</h2>
              <div className="flex gap-3">
                {[['light', Sun, 'Light'], ['dark', Moon, 'Dark']].map(([id, Icon, label]) => (
                  <button key={id} onClick={() => setTheme(id)}
                    className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${theme === id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0]'}`}>
                    <Icon size={16}/>{label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3">Daily Goal</h2>
              <div className="flex gap-2 flex-wrap">
                {['1 hour', '2 hours', '3 hours', '4+ hours'].map(h => (
                  <button key={h} className="px-4 py-2 rounded-lg text-sm font-medium border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0] hover:border-indigo-400 transition-all">{h}</button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3">Language Preference</h2>
              <select className="px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/40 dark:bg-white/06 text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 w-full">
                <option>Python</option><option>Java</option><option>C++</option><option>JavaScript</option>
              </select>
            </div>
          </Card>
        </div>
      )}

      {tab === 'Notifications' && (
        <div className="max-w-lg">
          <Card className="p-6">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Notification Preferences</h2>
            <div className="space-y-4">
              {[
                ['Daily reminder', 'Get a reminder to study at your set time'],
                ['SR due alerts', 'When problems are due for revision'],
                ['Friend activity', 'When friends solve problems or reach milestones'],
                ['Drive alerts', 'Campus placement drive notifications'],
                ['Weekly report', 'Your weekly progress summary'],
              ].map(([label, desc]) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-[#E2E6F0] dark:border-[#272A38] last:border-0">
                  <div>
                    <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">{label}</div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{desc}</div>
                  </div>
                  <div className="w-11 h-6 rounded-full bg-indigo-500 cursor-pointer relative flex-shrink-0">
                    <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white"/>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'Privacy' && (
        <div className="max-w-lg">
          <Card className="p-6">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Privacy Settings</h2>
            <div className="space-y-4">
              {[
                ['Show streak to friends', 'Friends can see your daily streak'],
                ["Show solved count", "Friends can see how many problems you've solved"],
                ['Allow friend requests', 'Let others send you friend requests'],
                ['Show college name', 'Display your college on your profile'],
              ].map(([label, desc]) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-[#E2E6F0] dark:border-[#272A38] last:border-0">
                  <div>
                    <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">{label}</div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{desc}</div>
                  </div>
                  <div className="w-11 h-6 rounded-full bg-indigo-500 cursor-pointer relative flex-shrink-0">
                    <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white"/>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'Blocked' && <BlockedPanel />}

      {tab === 'Connected' && (
        <div className="max-w-lg space-y-4">
          {[
            { name: 'GitHub', icon: '🐙', desc: 'Import projects and commits', connected: false },
            { name: 'LeetCode', icon: '⚡', desc: 'Sync solved problems', connected: true },
            { name: 'Google', icon: '🔵', desc: 'Login with Google', connected: true },
          ].map(acc => (
            <Card key={acc.name} className="p-4 flex items-center gap-4">
              <div className="text-3xl">{acc.icon}</div>
              <div className="flex-1">
                <div className="font-medium text-sm text-[#07090f] dark:text-[#F0F2FF]">{acc.name}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{acc.desc}</div>
              </div>
              <Button size="sm" variant={acc.connected ? 'secondary' : 'primary'}>
                {acc.connected ? 'Disconnect' : 'Connect'}
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function BlockedPanel() {
  const blocked = useUsersStore(s => s.blocked);
  const sync    = useUsersStore(s => s.sync);
  const unblock = useUsersStore(s => s.unblock);

  useEffect(() => { sync(); }, [sync]);

  return (
    <div className="max-w-lg">
      <Card className="p-6">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-1 flex items-center gap-2">
          <Ban size={16} className="text-red-500" /> Blocked users
        </h2>
        <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mb-4">
          These users can't message you and don't see you in the Members tab.
        </p>
        {blocked.length === 0 ? (
          <div className="text-sm text-[#8890A8] py-6 text-center">You haven't blocked anyone.</div>
        ) : (
          <ul className="divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
            {blocked.map(u => (
              <li key={u.id} className="py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {u.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] truncate">{u.name}</div>
                  <div className="text-xs text-[#8890A8] truncate">
                    {[u.jobRole, u.company, u.college].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <Button size="sm" variant="secondary" onClick={() => unblock(u.id)}>Unblock</Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
