import { useState, useRef, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Menu, Bell, Sun, Moon, Settings, LogOut, User, Search } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { MOCK_NOTIFICATIONS, MOCK_USER, getRank } from '../../data/mockData';

export default function TopBar() {
  const { openSidebar, theme, toggleTheme } = useUIStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const unread = MOCK_NOTIFICATIONS.filter(n => !n.read).length;
  const xp = user?.xp ?? MOCK_USER.xp;
  const rank = getRank(xp);

  useEffect(() => {
    function handler(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-15 fixed top-0 left-0 right-0 z-30 glass border-b border-white/70 dark:border-white/08 flex items-center px-4 gap-3">
      {/* Hamburger */}
      <button
        onClick={openSidebar}
        className="p-2 rounded-xl hover:bg-white/40 dark:hover:bg-white/12 text-[#1e2340] dark:text-[#9096B0] transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Logo */}
      <div className="text-lg font-bold gradient-text mr-2">PPP</div>

      {/* Search */}
      <div className="flex-1 max-w-sm hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white/30 dark:bg-white/08 border border-[#E2E6F0] dark:border-[#272A38] cursor-pointer hover:border-[#C8D0E0] dark:hover:border-[#363A50] transition-colors">
        <Search size={14} className="text-[#3d4468] dark:text-[#8890A8]" />
        <span className="text-sm text-[#3d4468] dark:text-[#8890A8]">Search topics, problems…</span>
      </div>

      <div className="flex-1" />

      {/* Rank chip */}
      <div
        className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-semibold"
        style={{ borderColor: rank.color + '55', background: rank.color + '18', color: rank.color }}
        title={`${rank.label} · ${xp} XP`}
      >
        <span>{rank.icon}</span>
        <span>{rank.label}</span>
      </div>

      {/* Streak */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-sm font-semibold">
        🔥 <span>{user?.streak ?? 14}</span>
      </div>

      {/* Notifications */}
      <NavLink to="/app/notifications" className="relative p-2 rounded-xl hover:bg-white/40 dark:hover:bg-white/12 text-[#1e2340] dark:text-[#9096B0] transition-colors">
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </NavLink>

      {/* Profile */}
      <div className="relative" ref={profileRef}>
        <button
          onClick={() => setProfileOpen(o => !o)}
          className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-bold text-sm flex items-center justify-center hover:ring-2 hover:ring-indigo-400/50 transition-all"
        >
          {user?.name?.[0] ?? 'U'}
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-12 w-64 glass rounded-2xl shadow-xl overflow-hidden z-50">
            {/* User info */}
            <div className="px-4 py-3 border-b border-[#E2E6F0] dark:border-[#272A38]">
              <div className="font-semibold text-[#07090f] dark:text-[#F0F2FF] text-sm">{user?.name ?? 'Student'}</div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{user?.email ?? 'student@example.com'}</div>
              <div className="text-xs text-indigo-500 mt-0.5">{user?.college ?? 'VIT Chennai'}</div>
              <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold rounded-full px-2 py-0.5 w-fit" style={{ background: rank.color + '18', color: rank.color }}>
                {rank.icon} {rank.label} · {xp} XP
              </div>
            </div>

            {/* Links */}
            <div className="py-1">
              <button onClick={() => { navigate('/app/profile'); setProfileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1e2340] dark:text-[#9096B0] hover:bg-white/40 dark:hover:bg-white/12 hover:text-[#0F1117] dark:hover:text-white transition-colors">
                <User size={15} /> Profile
              </button>
              <button onClick={() => { navigate('/app/settings'); setProfileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1e2340] dark:text-[#9096B0] hover:bg-white/40 dark:hover:bg-white/12 hover:text-[#0F1117] dark:hover:text-white transition-colors">
                <Settings size={15} /> Settings
              </button>
            </div>

            {/* Theme toggle */}
            <div className="px-4 py-2.5 border-t border-[#E2E6F0] dark:border-[#272A38] flex items-center justify-between">
              <span className="text-sm text-[#1e2340] dark:text-[#9096B0]">Theme</span>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/30 dark:bg-white/08 border border-[#E2E6F0] dark:border-[#272A38] text-sm text-[#1e2340] dark:text-[#9096B0] hover:border-[#C8D0E0] dark:hover:border-[#363A50] transition-colors"
              >
                {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </div>

            {/* Logout */}
            <div className="border-t border-[#E2E6F0] dark:border-[#272A38] py-1">
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                <LogOut size={15} /> Log out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
