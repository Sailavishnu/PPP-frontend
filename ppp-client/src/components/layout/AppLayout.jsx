import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileBottomNav from './MobileBottomNav';
import { useAptitudeStore }  from '../../store/aptitudeStore';
import { useSubjectStore }   from '../../store/subjectStore';
import { useInterviewStore } from '../../store/interviewStore';
import { useAIInterviewStore } from '../../store/aiInterviewStore';
import { useCommunityStore } from '../../store/communityStore';
import { useUIStore }        from '../../store/uiStore';
import { useUsersStore }     from '../../store/usersStore';
import { useNotificationStore } from '../../store/notificationStore';

export default function AppLayout() {
  const syncAptitude      = useAptitudeStore(s => s.syncFromDB);
  const syncSubject       = useSubjectStore(s => s.syncFromDB);
  const syncInterview     = useInterviewStore(s => s.syncFromDB);
  const syncAIInterview   = useAIInterviewStore(s => s.syncFromDB);
  const syncPosts         = useCommunityStore(s => s.syncPosts);
  const syncConversations = useCommunityStore(s => s.syncConversations);
  const syncPrefs         = useUIStore(s => s.syncFromDB);
  const syncUsers         = useUsersStore(s => s.sync);
  const startNotifPolling = useNotificationStore(s => s.startPolling);
  const stopNotifPolling  = useNotificationStore(s => s.stopPolling);

  useEffect(() => {
    syncAptitude();
    syncSubject();
    syncInterview();
    syncAIInterview();
    syncPosts();
    syncConversations();
    syncPrefs();
    syncUsers();
    startNotifPolling(15000);
    return () => stopNotifPolling();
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
