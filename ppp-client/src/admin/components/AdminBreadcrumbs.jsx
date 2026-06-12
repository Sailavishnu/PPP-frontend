import { Link, useLocation } from 'react-router-dom';

const labels = {
  dashboard: 'Dashboard',
  users: 'Users',
  support: 'Support & Feedback',
  content: 'Learning Content',
  analytics: 'Analytics',
  notifications: 'Notifications',
  settings: 'Settings',
  login: 'Admin Login',
};

export default function AdminBreadcrumbs() {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean).filter((part) => part !== 'admin');

  if (parts.length === 0) return null;

  const crumbs = [];
  let path = '/admin';

  for (const part of parts) {
    path += `/${part}`;
    crumbs.push({ label: labels[part] || prettyLabel(part), path });
  }

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">
      <Link to="/admin/dashboard" className="transition hover:text-[#111C45] dark:hover:text-white">
        Admin
      </Link>
      {crumbs.map((crumb, index) => (
        <span key={crumb.path} className="flex items-center gap-2">
          <span>/</span>
          {index === crumbs.length - 1 ? (
            <span className="text-[#0F1730] dark:text-white">{crumb.label}</span>
          ) : (
            <Link to={crumb.path} className="transition hover:text-[#111C45] dark:hover:text-white">
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}

function prettyLabel(value) {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
