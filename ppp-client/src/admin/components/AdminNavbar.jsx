import { useLocation } from 'react-router-dom';
import AdminBreadcrumbs from './AdminBreadcrumbs';
import AdminProfileDropdown from './AdminProfileDropdown';

const titles = {
  dashboard: 'Dashboard',
  users: 'Users',
  support: 'Support & Feedback',
  content: 'Learning Content',
  analytics: 'Analytics',
  notifications: 'Notifications',
  settings: 'Settings',
  login: 'Admin Login',
};

export default function AdminNavbar() {
  const location = useLocation();
  const current = location.pathname.split('/').filter(Boolean).pop() || 'dashboard';
  const title = titles[current] || 'Dashboard';

  return (
    <header className="border-b border-[#E2E8F2] bg-white px-5 py-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-[14px] text-[#5E6E89]">Admin App</p>
          <h1 className="mt-1 text-[31px] font-black tracking-[-0.03em] text-[#0F1730]">{title}</h1>
          <AdminBreadcrumbs />
        </div>
        <AdminProfileDropdown />
      </div>
    </header>
  );
}
