import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, BookOpen, Calculator, Users } from 'lucide-react';

const TABS = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/app/roadmap', icon: Map, label: 'Roadmap' },
  { to: '/app/subjects', icon: BookOpen, label: 'Subjects' },
  { to: '/app/aptitude', icon: Calculator, label: 'Aptitude' },
  { to: '/app/friends', icon: Users, label: 'Friends' },
];

export default function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#13151E]/95 backdrop-blur-md border-t border-[#E2E6F0] dark:border-[#272A38] flex sm:hidden">
      {TABS.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${
              isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]'
            }`
          }
        >
          <Icon size={20} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
