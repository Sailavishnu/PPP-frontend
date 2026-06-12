import { NavLink } from 'react-router-dom';
import {
  BarChart2,
  Bell,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  Shield,
  Users,
} from 'lucide-react';

const activeLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/support', label: 'Support & Feedback', icon: LifeBuoy },
  { to: '/admin/content', label: 'Learning Content', icon: FileText },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart2 },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
  return (
    <aside className="glass flex w-full shrink-0 flex-col rounded-[26px] border border-white/30 p-3.5 lg:w-[272px]">
      <div className="mb-4 flex items-center gap-3 border-b border-white/20 pb-3.5 dark:border-white/10">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/30">
          <Shield size={18} />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
            Secure Console
          </p>
          <h1 className="text-[17px] font-black text-[#0F1730] dark:text-white">PPP Admin</h1>
        </div>
      </div>

      <nav className="space-y-1.5">
        {activeLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition',
                isActive
                  ? 'bg-[#111C45] text-white shadow-lg shadow-indigo-500/20'
                  : 'text-[#34405F] hover:bg-white/50 dark:text-[#D7DEFF] dark:hover:bg-white/8',
              ].join(' ')
            }
          >
            <Icon size={17} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

    </aside>
  );
}
