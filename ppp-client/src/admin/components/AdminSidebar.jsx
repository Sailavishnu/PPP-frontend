import { NavLink } from 'react-router-dom';
import {
  BarChart2,
  Bell,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  Lock,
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
];

const futureLinks = [
  { label: 'Notifications', icon: Bell },
  { label: 'Settings', icon: Settings },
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

      <div className="my-4 border-t border-white/20 pt-4 dark:border-white/10">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
          Coming Soon
        </p>
        <div className="space-y-1.5">
          {futureLinks.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex cursor-not-allowed items-center gap-3 rounded-2xl border border-dashed border-white/20 px-3.5 py-2.5 text-sm font-medium text-[#6F789B] opacity-70 dark:border-white/10 dark:text-[#9096B0]"
            >
              <Icon size={17} />
              <span className="flex-1">{label}</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                <Lock size={10} />
                Soon
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
