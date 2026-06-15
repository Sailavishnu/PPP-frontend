import { NavLink, useNavigate } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { useCommunityStore } from '../../store/communityStore';
import {
  House, LayoutDashboard, Map, BookOpen, Calculator, FileText,
  Mic, CheckSquare, Bot, Building2, Users, Library, MessageSquare, History, LifeBuoy, X
} from 'lucide-react';
import { Menu } from 'lucide-react';

const NAV = [
  { to: '/app/home',         icon: House,           label: 'Home' },
  { to: '/app/roadmap',      icon: Map,             label: 'Roadmap' },
  { to: '/app/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/subjects',     icon: BookOpen,        label: 'Subjects' },
  { to: '/app/aptitude',     icon: Calculator,      label: 'Aptitude' },
  { to: '/app/resume',       icon: FileText,        label: 'Resume' },
  { to: '/app/interview',    icon: Mic,             label: 'Interview Prep' },
  { to: '/app/tests',        icon: CheckSquare,     label: 'Take Test' },
  { to: '/app/companies',    icon: Building2,       label: 'Companies' },
  { to: '/app/ai-interview', icon: Bot,             label: 'AI Interview' },
  { to: '/app/community',    icon: Users,           label: 'Community' },
  { to: '/app/messages',     icon: MessageSquare,   label: 'Messages', unreadBadge: true },
  { to: '/app/reviews',      icon: FileText,       label: 'Reviews' },
  { to: '/app/requests',     icon: LifeBuoy,       label: 'Requests' },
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
        {/* Sidebar menu starts immediately (no header / user card) */}
        <div className="px-3 py-2 border-b border-white/60 dark:border-white/08">
          <button
            onClick={() => toggleSidebar()}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#1e2340] dark:text-[#9096B0] hover:bg-white/30 dark:hover:bg-white/08 transition-colors"
          >
            <Menu size={16} />
            <span>Toggle Menu</span>
          </button>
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
