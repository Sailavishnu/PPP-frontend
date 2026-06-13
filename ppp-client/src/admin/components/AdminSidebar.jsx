import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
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
import { useAdminAuth } from '../hooks/useAdminAuth';

const activeLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/support', label: 'Support & Feedback', icon: LifeBuoy },
  { to: '/admin/requests', label: 'User Requests', icon: FileText },
  { to: '/admin/content', label: 'Learning Content', icon: FileText },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart2 },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
  const navigate = useNavigate();
  const { logoutAdmin } = useAdminAuth();

  async function handleLogout() {
    await logoutAdmin();
    navigate('/admin/login', { replace: true });
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-r border-[#E2E8F2] bg-white px-4 py-4 lg:w-[270px]">
      <div className="mb-5 flex items-center gap-3 border-b border-[#E8EEF6] pb-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2E6CF6] text-white shadow-sm">
          <Shield size={18} />
        </div>
        <div>
          <h1 className="text-[20px] font-black tracking-[-0.02em] text-[#0F1730]">CFA Admin</h1>
          <p className="text-[14px] text-[#5E6E89]">Standalone Console</p>
        </div>
      </div>

      <nav className="space-y-2">
        {activeLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-[18px] px-4 py-3 text-[16px] font-medium transition',
                isActive
                  ? 'bg-[#EAF2FF] text-[#2E6CF6]'
                  : 'text-[#34405F] hover:bg-[#F4F7FB]',
              ].join(' ')
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-[#E8EEF6] pt-5">
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-3 rounded-[18px] px-4 py-3 text-[16px] font-medium text-[#EA4335] transition hover:bg-[#FFF4F3]"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current">
            <span className="block h-2 w-2 rounded-full bg-current" />
          </span>
          Logout
        </button>
      </div>

    </aside>
  );
}
