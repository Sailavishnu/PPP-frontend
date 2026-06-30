import { NavLink, useNavigate } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { useCommunityStore } from '../../store/communityStore';
import {
  House, LayoutDashboard, Map, BookOpen, Calculator, FileText,
  Mic, CheckSquare, Bot, Building2, Users, Library, MessageSquare, History, LifeBuoy, X,
  Sparkles,
} from 'lucide-react';
import { Menu } from 'lucide-react';

const NAV = [
  { to: '/app/home',         icon: House,           label: 'Home' },
  { to: '/app/roadmap',      icon: Map,             label: 'Roadmap' },
  { to: '/app/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/subjects',     icon: BookOpen,        label: 'Subjects' },
  { to: '/app/aptitude',     icon: Calculator,      label: 'Aptitude' },
  { to: '/app/resume',       icon: FileText,        label: 'Resume',       highlight: true, badge: 'AI' },
  { to: '/app/interview',    icon: Mic,             label: 'Interview Prep' },
  { to: '/app/tests',        icon: CheckSquare,     label: 'Take Test' },
  { to: '/app/companies',    icon: Building2,       label: 'Companies' },
  { to: '/app/ai-interview', icon: Bot,             label: 'AI Interview', highlight: true, badge: '🔥 Try' },
  { to: '/app/community',    icon: Users,           label: 'Community' },
  { to: '/app/messages',     icon: MessageSquare,   label: 'Messages', unreadBadge: true },
  { to: '/app/reviews',      icon: FileText,        label: 'Reviews' },
  { to: '/app/requests',     icon: LifeBuoy,        label: 'Requests' },
  { to: '/app/resources',    icon: Library,         label: 'Resources' },
  { to: '/app/history',      icon: History,         label: 'History' },
];

export default function Sidebar() {
  const { sidebarOpen, closeSidebar } = useUIStore();
  const toggleSidebar = useUIStore(s => s.toggleSidebar);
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
        {/* Close button */}
        <div className="px-3 py-2 border-b border-white/60 dark:border-white/08">
          <button
            onClick={closeSidebar}
            aria-label="Close menu"
            className="w-full flex items-center justify-end gap-3 px-3 py-2 rounded-lg text-sm text-[#1e2340] dark:text-[#9096B0] hover:bg-white/30 dark:hover:bg-white/08 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {NAV.map(({ to, icon: Icon, label, badge, unreadBadge, highlight }) => (
            <SidebarLink
              key={to}
              to={to}
              icon={Icon}
              label={label}
              badge={badge}
              unreadBadge={unreadBadge}
              highlight={highlight}
              onNavigate={closeSidebar}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}

function SidebarLink({ to, icon: Icon, label, badge, unreadBadge, highlight, onNavigate }) {
  const unread = useCommunityStore(s => unreadBadge ? s.conversations.reduce((sum, c) => sum + (c.unread || 0), 0) : 0);
  const displayBadge = unreadBadge && unread > 0 ? unread : null;

  if (highlight) {
    return (
      <NavLink
        to={to}
        onClick={onNavigate}
        className={({ isActive }) => `
          relative flex items-center justify-between px-3 py-2.5 rounded-xl my-0.5
          transition-all duration-200 group overflow-hidden
          ${isActive
            ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 shadow-md shadow-indigo-500/20'
            : 'text-indigo-600 dark:text-indigo-300'
          }
        `}
        style={({ isActive }) => !isActive ? {
          background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.12) 100%)',
          boxShadow: '0 0 12px rgba(99,102,241,0.20), inset 0 1px 0 rgba(255,255,255,0.15)',
          border: '1px solid rgba(99,102,241,0.30)',
        } : {
          background: 'linear-gradient(135deg, rgba(99,102,241,0.25) 0%, rgba(168,85,247,0.20) 100%)',
          boxShadow: '0 0 20px rgba(99,102,241,0.35)',
          border: '1px solid rgba(99,102,241,0.50)',
        }}
      >
        {/* animated glow pulse */}
        <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/0 via-indigo-400/10 to-purple-500/0 animate-pulse pointer-events-none" />

        <div className="flex items-center gap-3 relative z-10">
          <div className="relative">
            <Icon className="w-[18px] h-[18px] text-indigo-500 dark:text-indigo-300 drop-shadow-[0_0_6px_rgba(99,102,241,0.8)]" />
          </div>
          <span className="text-sm font-bold bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-indigo-300 dark:to-violet-300 bg-clip-text text-transparent">
            {label}
          </span>
        </div>

        {badge && (
          <span className="relative z-10 flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide
            bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-sm shadow-indigo-500/40
            animate-bounce"
            style={{ animationDuration: '2s' }}
          >
            <Sparkles size={8} />
            {badge}
          </span>
        )}
      </NavLink>
    );
  }

  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) => `
        flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group my-0.5
        ${isActive
          ? 'bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 shadow-sm'
          : 'text-[#3d4468] dark:text-[#8890A8] hover:bg-white/40 dark:hover:bg-white/08 hover:text-[#07090f] dark:hover:text-[#F0F2FF]'
        }
      `}
    >
      <div className="flex items-center gap-3">
        <Icon className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      {displayBadge && (
        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500 text-white">
          {displayBadge}
        </span>
      )}
    </NavLink>
  );
}
