import { NavLink, useNavigate } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { useCommunityStore } from '../../store/communityStore';
import {
  House, LayoutDashboard, Map, BookOpen, Calculator, FileText,
  Mic, Bot, Building2, Users, Library, MessageSquare, History, X
} from 'lucide-react';

const NAV = [
  { to: '/app/home',         icon: House,           label: 'Home' },
  { to: '/app/roadmap',      icon: Map,             label: 'Roadmap' },
  { to: '/app/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/subjects',     icon: BookOpen,        label: 'Subjects' },
  { to: '/app/aptitude',     icon: Calculator,      label: 'Aptitude' },
  { to: '/app/resume',       icon: FileText,        label: 'Resume' },
  { to: '/app/interview',    icon: Mic,             label: 'Interview Prep' },
  { to: '/app/ai-interview', icon: Bot,             label: 'AI Interview' },
  { to: '/app/companies',    icon: Building2,       label: 'Companies' },
  { to: '/app/community',    icon: Users,           label: 'Community' },
  { to: '/app/history',      icon: History,         label: 'History' },
  { to: '/app/messages',     icon: MessageSquare,   label: 'Messages', unreadBadge: true },
  { to: '/app/resources',    icon: Library,         label: 'Resources' },
];

export default function Sidebar() {
  const { sidebarOpen, closeSidebar } = useUIStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <>
      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 z-50
        glass border-r border-white/70 dark:border-white/08
        flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/60 dark:border-white/08">
          <div className="text-xl font-bold gradient-text">PPP</div>
          <button
            onClick={closeSidebar}
            className="p-1.5 rounded-lg hover:bg-white/30 dark:hover:bg-white/08 text-[#3d4468] dark:text-[#8890A8] hover:text-[#0F1117] dark:hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* User card */}
        <div className="px-4 py-3 border-b border-white/60 dark:border-white/08">
          <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/30 dark:hover:bg-white/08 cursor-pointer transition-colors"
            onClick={() => { navigate('/app/profile'); closeSidebar(); }}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.[0] ?? 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF] truncate">{user?.name ?? 'Student'}</div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8] truncate">{user?.college ?? 'College'}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {NAV.map(({ to, icon: Icon, label, badge, unreadBadge }) => (
            <SidebarLink
              key={to}
              to={to}
              icon={Icon}
              label={label}
              badge={badge}
              unreadBadge={unreadBadge}
              onNavigate={closeSidebar}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}

function SidebarLink({ to, icon: Icon, label, badge, unreadBadge, onNavigate }) {
  const unread = useCommunityStore(s => unreadBadge ? s.conversations.reduce((sum, c) => sum + (c.unread || 0), 0) : 0);
  const displayBadge = unreadBadge && unread > 0 ? unread : badge;
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 text-sm font-medium transition-all duration-150 ${
          isActive
            ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
            : 'text-[#1e2340] dark:text-[#9096B0] hover:bg-white/30 dark:hover:bg-white/08 hover:text-[#0F1117] dark:hover:text-white'
        }`
      }
    >
      <Icon size={17} />
      <span className="flex-1">{label}</span>
      {displayBadge && (
        <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
          unreadBadge && unread > 0
            ? 'bg-indigo-500 text-white'
            : 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-500 dark:text-indigo-400'
        }`}>
          {displayBadge}
        </span>
      )}
    </NavLink>
  );
}
