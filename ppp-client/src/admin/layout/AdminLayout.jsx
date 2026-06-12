import { Outlet } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';
import AdminSidebar from '../components/AdminSidebar';

export default function AdminLayout() {
  return (
    <div className="min-h-screen px-3 py-3 md:px-4 md:py-4">
      <div className="mx-auto grid max-w-[1400px] gap-3 lg:grid-cols-[272px_minmax(0,1fr)]">
        <AdminSidebar />
        <div className="min-w-0 space-y-3">
          <AdminNavbar />
          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
