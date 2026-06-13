import { Outlet } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';
import AdminSidebar from '../components/AdminSidebar';

export default function AdminLayout() {
  return (
    <div className="admin-shell min-h-screen bg-[#F5F7FB] px-0 py-0">
      <div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[270px_minmax(0,1fr)]">
        <AdminSidebar />
        <div className="min-w-0 border-l border-[#E2E8F2] bg-[#F5F7FB]">
          <AdminNavbar />
          <main className="min-w-0 px-4 py-4 md:px-5 md:py-5">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
