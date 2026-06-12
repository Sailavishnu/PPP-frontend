import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_LABELS = {
  admin: 'Admin',
  dashboard: 'Dashboard',
  users: 'Users',
};

export default function AdminBreadcrumbs() {
  const { pathname } = useLocation();

  // Build segments from path, e.g. /admin/users/123 → ['admin','users','123']
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length <= 1) return null; // Hide on root /admin

  const crumbs = segments.map((seg, idx) => {
    const path = '/' + segments.slice(0, idx + 1).join('/');
    const label = ROUTE_LABELS[seg] || (seg.length === 24 ? 'User Detail' : seg);
    const isLast = idx === segments.length - 1;
    return { path, label, isLast };
  });

  return (
    <nav className="mt-2 flex items-center gap-1.5 text-xs font-medium" aria-label="Breadcrumb">
      <Link
        to="/admin/dashboard"
        className="flex items-center gap-1 text-[#9096B0] hover:text-indigo-500 transition-colors"
      >
        <Home size={13} />
      </Link>
      {crumbs.slice(1).map((crumb, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight size={13} className="text-[#9096B0]/50" />
          {crumb.isLast ? (
            <span className="text-[#07090f] dark:text-white font-semibold">{crumb.label}</span>
          ) : (
            <Link
              to={crumb.path}
              className="text-[#9096B0] hover:text-indigo-500 transition-colors"
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
