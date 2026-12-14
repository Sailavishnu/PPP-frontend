import { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { useUsersStore } from '../../store/usersStore';
import { updateProfile } from '../../services/authService';
import api from '../../services/api';
import { toast } from 'react-hot-toast';
import { Sun, Moon, Ban, Lock, Trash2, AlertTriangle, Eye, EyeOff } from 'lucide-react';

const TABS = ['Account', 'Personal', 'Preferences', 'Notifications', 'Privacy', 'Blocked', 'Connected'];

export default function Settings() {
  const [tab, setTab] = useState('Account');
  const { theme, setTheme } = useUIStore();
  const { user } = useAuthStore();

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Settings</h1>
        <p className="text-sm text-[#8890A8] mt-1">Manage your account, preferences, and privacy settings</p>
      </div>

      {/* Modern Tabs */}
      <div className="bg-white dark:bg-[#13151E] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-2 shadow-sm">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {TABS.map(t => (
            <button 
              key={t} 
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                tab === t 
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30' 
                  : 'text-[#3d4468] dark:text-[#8890A8] hover:bg-[#F8F9FC] dark:hover:bg-[#1a1a2e]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {tab === 'Account'      && <AccountTab user={user} />}
        {tab === 'Personal'     && <PersonalTab />}
        {tab === 'Preferences'  && <PreferencesTab theme={theme} setTheme={setTheme} user={user} />}
        {tab === 'Notifications' && <NotificationsTab />}
        {tab === 'Privacy'      && <PrivacyTab />}
        {tab === 'Blocked'      && <BlockedPanel />}
        {tab === 'Connected'    && <ConnectedTab />}
      </div>
    </div>
  );
}

// ── Account Tab ───────────────────────────────────────────────────────────────

function AccountTab({ user }) {
  const updateUser = useAuthStore(s => s.updateUser);

  // Profile fields
  const [name,           setName]           = useState(user?.name           ?? '');
  const [college,        setCollege]        = useState(user?.college        ?? '');
  const [branch,         setBranch]         = useState(user?.branch         ?? '');
  const [targetGradYear, setTargetGradYear] = useState(user?.targetGradYear ?? '');
  const [savingProfile,  setSavingProfile]  = useState(false);

  const saveProfile = async () => {
    setSavingProfile(true);
    try {
      const res = await updateProfile({ name, college, branch, targetGradYear });
      updateUser(res.data.user ?? { name, college, branch, targetGradYear });
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save profile');
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Card className="p-8">
        <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-6">Profile Information</h2>
        
        {/* Avatar Section */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8 pb-8 border-b border-[#E2E6F0] dark:border-[#272A38]">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
            {user?.name?.[0]?.toUpperCase() ?? 'U'}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-1">Profile Picture</h3>
            <p className="text-sm text-[#8890A8] mb-3">Update your avatar to personalize your profile</p>
            <Button variant="secondary" size="sm">
              Change Photo
            </Button>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
              Full Name
            </label>
            <Input 
              value={name} 
              onChange={e => setName(e.target.value)}
              className="text-base"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
              Email Address
            </label>
            <Input 
              type="email" 
              defaultValue={user?.email} 
              disabled 
              className="text-base bg-[#F8F9FC] dark:bg-[#0C0E14] cursor-not-allowed opacity-60"
            />
            <p className="text-xs text-[#8890A8] mt-1.5">Email cannot be changed</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                College
              </label>
              <Input 
                value={college} 
                onChange={e => setCollege(e.target.value)}
                className="text-base"
                placeholder="Your college name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                Branch
              </label>
              <Input 
                value={branch} 
                onChange={e => setBranch(e.target.value)}
                className="text-base"
                placeholder="Your branch"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
              Target Graduation Year
            </label>
            <Input 
              value={targetGradYear} 
              onChange={e => setTargetGradYear(e.target.value)}
              className="text-base"
              placeholder="2025"
            />
          </div>

          <Button 
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700" 
            onClick={saveProfile} 
            disabled={savingProfile}
          >
            {savingProfile ? 'Saving Changes...' : 'Save Changes'}
          </Button>
        </div>
      </Card>
    </div>
  );
}

// ── Personal Tab (Security) ───────────────────────────────────────────────────

function PersonalTab() {
  const { logout } = useAuthStore();
  
  // Change Password
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Delete Account
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [deleting, setDeleting] = useState(false);

  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/(?=.*[a-z])/.test(password)) return 'Must contain a lowercase letter';
    if (!/(?=.*[A-Z])/.test(password)) return 'Must contain an uppercase letter';
    if (!/(?=.*\d)/.test(password)) return 'Must contain a number';
    return '';
  };

  const handleChangePassword = async () => {
    setPasswordError('');

    // Validation
    if (!currentPassword) {
      setPasswordError('Current password is required');
      toast.error('Current password is required');
      return;
    }

    const newPassError = validatePassword(newPassword);
    if (newPassError) {
      setPasswordError(newPassError);
      toast.error(newPassError);
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      toast.error('Passwords do not match');
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError('New password must be different from current password');
      toast.error('New password must be different');
      return;
    }

    setChangingPassword(true);
    try {
      await api.put('/auth/change-password', {
        currentPassword,
        newPassword,
      });
      toast.success('Password changed successfully! Please login again.');
      
      // Clear fields
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      
      // Logout user to force re-login with new password
      setTimeout(() => {
        logout();
        window.location.href = '/login';
      }, 2000);
    } catch (err) {
      const message = err?.response?.data?.message || 'Failed to change password';
      setPasswordError(message);
      toast.error(message);
    } finally {
      setChangingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmation !== 'DELETE') {
      toast.error('Please type DELETE to confirm');
      return;
    }

    if (!window.confirm('⚠️ FINAL WARNING: This action cannot be undone. All your data will be permanently deleted. Are you absolutely sure?')) {
      return;
    }

    setDeleting(true);
    try {
      await api.delete('/auth/delete-account');
      toast.success('Account deleted successfully');
      logout();
      window.location.href = '/';
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete account');
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-lg space-y-6">
      {/* Change Password */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-5 h-5 text-indigo-500" />
          <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Change Password</h2>
        </div>
        <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-6">
          Update your password to keep your account secure
        </p>

        {passwordError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
            {passwordError}
          </div>
        )}

        <div className="space-y-4">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-[#1e2340] dark:text-[#E2E6F0] mb-2">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8890A8] hover:text-[#4B5168] transition-colors"
              >
                {showCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-[#1e2340] dark:text-[#E2E6F0] mb-2">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8890A8] hover:text-[#4B5168] transition-colors"
              >
                {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="mt-1.5 text-xs text-[#8890A8]">
              Must be 8+ characters with uppercase, lowercase, and number
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-[#1e2340] dark:text-[#E2E6F0] mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8890A8] hover:text-[#4B5168] transition-colors"
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <Button 
            className="w-full" 
            onClick={handleChangePassword} 
            disabled={changingPassword || !currentPassword || !newPassword || !confirmPassword}
          >
            {changingPassword ? 'Changing Password...' : 'Change Password'}
          </Button>
        </div>
      </Card>

      {/* Delete Account - Danger Zone */}
      <Card className="p-6 border-2 border-red-200 dark:border-red-800">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
          <h2 className="font-semibold text-red-600 dark:text-red-400">Danger Zone</h2>
        </div>
        <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-4">
          Once you delete your account, there is no going back. All your progress, data, and history will be permanently erased.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1e2340] dark:text-[#E2E6F0] mb-2">
              Type <span className="font-bold text-red-600">DELETE</span> to confirm
            </label>
            <input
              type="text"
              value={deleteConfirmation}
              onChange={(e) => setDeleteConfirmation(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border-2 border-red-200 dark:border-red-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
              placeholder="Type DELETE"
            />
          </div>

          <Button 
            variant="danger" 
            className="w-full flex items-center justify-center gap-2" 
            onClick={handleDeleteAccount}
            disabled={deleteConfirmation !== 'DELETE' || deleting}
          >
            <Trash2 size={16} />
            {deleting ? 'Deleting Account...' : 'Permanently Delete Account'}
          </Button>
        </div>
      </Card>
    </div>
  );
}

// ── Preferences Tab ───────────────────────────────────────────────────────────

const DAILY_GOALS = ['1 hour', '2 hours', '3 hours', '4+ hours'];
const GOAL_VALUES = { '1 hour': 1, '2 hours': 2, '3 hours': 3, '4+ hours': 4 };
const LANGUAGES   = ['Python', 'Java', 'C++', 'JavaScript'];

function PreferencesTab({ theme, setTheme, user }) {
  const updateUser = useAuthStore(s => s.updateUser);
  const [dailyHours,       setDailyHours]       = useState(user?.dailyHours       ?? null);
  const [learningLanguage, setLearningLanguage] = useState(user?.learningLanguage ?? 'Python');
  const [saving,           setSaving]           = useState(false);

  const savePrefs = async () => {
    setSaving(true);
    try {
      const res = await updateProfile({ dailyHours, learningLanguage });
      updateUser(res.data.user ?? { dailyHours, learningLanguage });
      toast.success('Preferences saved');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save preferences');
    } finally {
      setSaving(false);
    }
  };

  return (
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
            {DAILY_GOALS.map(h => (
              <button key={h}
                onClick={() => setDailyHours(GOAL_VALUES[h])}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${dailyHours === GOAL_VALUES[h] ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0] hover:border-indigo-400'}`}>
                {h}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3">Language Preference</h2>
          <select
            value={learningLanguage}
            onChange={e => setLearningLanguage(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/40 dark:bg-white/06 text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 w-full">
            {LANGUAGES.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        <Button className="w-full" onClick={savePrefs} disabled={saving}>
          {saving ? 'Saving…' : 'Save Preferences'}
        </Button>
      </Card>
    </div>
  );
}

// ── Notifications Tab ─────────────────────────────────────────────────────────

const NOTIF_ITEMS = [
  { key: 'dailyReminder',  label: 'Daily reminder',  desc: 'Get a reminder to study at your set time',            defaultOn: true  },
  { key: 'srDue',          label: 'SR due alerts',   desc: 'When problems are due for revision',                  defaultOn: true  },
  { key: 'friendActivity', label: 'Friend activity', desc: 'When friends solve problems or reach milestones',     defaultOn: false },
  { key: 'driveAlerts',    label: 'Drive alerts',    desc: 'Campus placement drive notifications',                defaultOn: true  },
  { key: 'weeklyReport',   label: 'Weekly report',   desc: 'Your weekly progress summary',                        defaultOn: true  },
];

function NotificationsTab() {
  // TODO: persist to backend via api.put('/auth/profile', { notifPrefs }) when backend support is added.
  // For now, persists to localStorage so the UI is stateful across sessions.
  const stored = (() => {
    try { return JSON.parse(localStorage.getItem('ppp-notif-prefs') || '{}'); }
    catch { return {}; }
  })();

  const initial = Object.fromEntries(
    NOTIF_ITEMS.map(({ key, defaultOn }) => [key, stored[key] ?? defaultOn])
  );
  const [prefs, setPrefs] = useState(initial);

  const toggle = (key) => {
    setPrefs(prev => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem('ppp-notif-prefs', JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="max-w-lg">
      <Card className="p-6">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Notification Preferences</h2>
        <div className="space-y-4">
          {NOTIF_ITEMS.map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2 border-b border-[#E2E6F0] dark:border-[#272A38] last:border-0">
              <div>
                <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">{label}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{desc}</div>
              </div>
              <button
                onClick={() => toggle(key)}
                className={`w-11 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${prefs[key] ? 'bg-indigo-500' : 'bg-[#D1D5DB] dark:bg-[#374151]'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${prefs[key] ? 'right-1' : 'left-1'}`}/>
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── Privacy Tab ───────────────────────────────────────────────────────────────

const PRIVACY_ITEMS = [
  { key: 'showStreak',         label: 'Show streak to friends',  desc: 'Friends can see your daily streak',                       defaultOn: true  },
  { key: 'showSolvedCount',    label: 'Show solved count',        desc: "Friends can see how many problems you've solved",          defaultOn: true  },
  { key: 'allowFriendReqs',    label: 'Allow friend requests',    desc: 'Let others send you friend requests',                     defaultOn: true  },
  { key: 'showCollege',        label: 'Show college name',        desc: 'Display your college on your profile',                    defaultOn: true  },
];

function PrivacyTab() {
  // TODO: persist to backend via api.put('/auth/profile', { privacyPrefs }) when backend support is added.
  // For now, persists to localStorage so the UI is stateful across sessions.
  const stored = (() => {
    try { return JSON.parse(localStorage.getItem('ppp-privacy-prefs') || '{}'); }
    catch { return {}; }
  })();

  const initial = Object.fromEntries(
    PRIVACY_ITEMS.map(({ key, defaultOn }) => [key, stored[key] ?? defaultOn])
  );
  const [prefs, setPrefs] = useState(initial);

  const toggle = (key) => {
    setPrefs(prev => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem('ppp-privacy-prefs', JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="max-w-lg">
      <Card className="p-6">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Privacy Settings</h2>
        <div className="space-y-4">
          {PRIVACY_ITEMS.map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2 border-b border-[#E2E6F0] dark:border-[#272A38] last:border-0">
              <div>
                <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">{label}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{desc}</div>
              </div>
              <button
                onClick={() => toggle(key)}
                className={`w-11 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${prefs[key] ? 'bg-indigo-500' : 'bg-[#D1D5DB] dark:bg-[#374151]'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${prefs[key] ? 'right-1' : 'left-1'}`}/>
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── Blocked Tab ───────────────────────────────────────────────────────────────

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

// ── Connected Tab ─────────────────────────────────────────────────────────────

function ConnectedTab() {
  const user = useAuthStore(s => s.user);
  const googleConnected = Boolean(user?.isGoogleUser);

  const accounts = [
    {
      name: 'GitHub',
      icon: '🐙',
      desc: 'Import projects and commits',
      connected: false,
      comingSoon: true,
    },
    {
      name: 'LeetCode',
      icon: '⚡',
      desc: 'Sync solved problems',
      connected: false,   // no real sync implemented yet
      comingSoon: true,
    },
    {
      name: 'Google',
      icon: '🔵',
      desc: 'Login with Google',
      connected: googleConnected,
      comingSoon: false,
    },
  ];

  return (
    <div className="max-w-lg space-y-4">
      {accounts.map(acc => (
        <Card key={acc.name} className="p-4 flex items-center gap-4">
          <div className="text-3xl">{acc.icon}</div>
          <div className="flex-1">
            <div className="font-medium text-sm text-[#07090f] dark:text-[#F0F2FF]">{acc.name}</div>
            <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{acc.desc}</div>
          </div>
          {acc.comingSoon ? (
            <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#8890A8] dark:text-[#6b7080] border border-[#E2E6F0] dark:border-[#272A38]">
              Coming Soon
            </span>
          ) : acc.connected ? (
            <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
              Connected
            </span>
          ) : (
            <Button size="sm" variant="primary" disabled>
              Connect
            </Button>
          )}
        </Card>
      ))}
    </div>
  );
}
