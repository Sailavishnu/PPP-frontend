import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, BookOpen, Users, MessageSquare } from 'lucide-react';
import { useCommunityStore } from '../../store/communityStore';

const TABS = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/app/roadmap',   icon: Map,             label: 'Roadmap' },
  { to: '/app/subjects',  icon: BookOpen,        label: 'Subjects' },
  { to: '/app/community', icon: Users,           label: 'Community' },
  { to: '/app/messages',  icon: MessageSquare,   label: 'Messages', unreadBadge: true },
];

export default function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#13151E]/95 backdrop-blur-md border-t border-[#E2E6F0] dark:border-[#272A38] flex sm:hidden">
      {TABS.map(tab => <BottomTab key={tab.to} {...tab} />)}
    </nav>
  );
}

function BottomTab({ to, icon: Icon, label, unreadBadge }) {
  const unread = useCommunityStore(s => unreadBadge ? s.conversations.reduce((sum, c) => sum + (c.unread || 0), 0) : 0);
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex-1 flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors relative ${
          isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]'
        }`
      }
    >
      <div className="relative">
        <Icon size={20} />
        {unreadBadge && unread > 0 && (
          <span className="absolute -top-1 -right-2 bg-indigo-500 text-white text-[8px] font-bold rounded-full px-1 min-w-[14px] h-[14px] flex items-center justify-center">
            {unread}
          </span>
        )}
      </div>
      {label}
    </NavLink>
  );
}
