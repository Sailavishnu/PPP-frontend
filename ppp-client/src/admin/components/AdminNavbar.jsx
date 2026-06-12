import AdminBreadcrumbs from './AdminBreadcrumbs';
import AdminProfileDropdown from './AdminProfileDropdown';

export default function AdminNavbar() {
  return (
    <header className="glass rounded-[28px] border border-white/30 px-5 py-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
            Admin Panel
          </p>
          <AdminBreadcrumbs />
        </div>
        <AdminProfileDropdown />
      </div>
    </header>
  );
}
