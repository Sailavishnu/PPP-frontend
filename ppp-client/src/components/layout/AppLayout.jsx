import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileBottomNav from './MobileBottomNav';
import { useAptitudeStore }  from '../../store/aptitudeStore';
import { useSubjectStore }   from '../../store/subjectStore';
import { useInterviewStore } from '../../store/interviewStore';

export default function AppLayout() {
  const syncAptitude  = useAptitudeStore(s => s.syncFromDB);
  const syncSubject   = useSubjectStore(s => s.syncFromDB);
  const syncInterview = useInterviewStore(s => s.syncFromDB);

  useEffect(() => {
    syncAptitude();
    syncSubject();
    syncInterview();
  }, []);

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
