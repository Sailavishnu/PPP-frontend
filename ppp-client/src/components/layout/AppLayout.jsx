import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileBottomNav from './MobileBottomNav';

export default function AppLayout() {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Sidebar />
      <main className="pt-[60px] pb-16 sm:pb-0 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>
      <MobileBottomNav />
    </div>
  );
}
