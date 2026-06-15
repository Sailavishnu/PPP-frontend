import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';

import Landing from './pages/Landing';
import AuthPage from './pages/AuthPage';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import OnboardingLayout from './pages/onboarding/OnboardingLayout';

import AppLayout from './components/layout/AppLayout';
import Home from './pages/app/Home';
import Dashboard from './pages/app/Dashboard';
import Roadmap from './pages/app/Roadmap';
import Subjects from './pages/app/Subjects';
import Aptitude from './pages/app/Aptitude';
import Resume from './pages/app/Resume';
import InterviewPrep from './pages/app/InterviewPrep';
import TakeTest from './pages/app/TakeTest';
import AIInterview   from './pages/app/AIInterview';
import Companies from './pages/app/Companies';
import Community from './pages/app/Community';
import Messages  from './pages/app/Messages';
import Resources from './pages/app/Resources';
import Notifications from './pages/app/Notifications';
import Settings from './pages/app/Settings';
import Profile from './pages/app/Profile';
import History from './pages/app/History';
import Reviews from './pages/app/Reviews';
import Requests from './pages/app/Requests';
import { AdminAuthProvider } from './admin/context/AdminAuthContext';
import AdminApp from './admin/AdminApp';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function OnboardedRoute({ children }) {
  const { user } = useAuthStore();
  if (!user?.onboardingComplete) return <Navigate to="/onboarding/1" replace />;
  return children;
}

function SubjectRedirect() {
  const { areaId, topicId } = useParams();
  const qp = new URLSearchParams();
  if (areaId) qp.set('area', areaId);
  if (topicId) qp.set('topic', topicId);
  const query = qp.toString();
  return <Navigate to={`/app/subjects${query ? `?${query}` : ''}`} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login"  element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route
          path="/admin/*"
          element={
            <AdminAuthProvider>
              <AdminApp />
            </AdminAuthProvider>
          }
        />

        <Route path="/onboarding/:step" element={
          <ProtectedRoute><OnboardingLayout /></ProtectedRoute>
        } />

        <Route path="/subject/:areaId" element={
          <ProtectedRoute><OnboardedRoute><SubjectRedirect /></OnboardedRoute></ProtectedRoute>
        } />
        <Route path="/subject/:areaId/:topicId" element={
          <ProtectedRoute><OnboardedRoute><SubjectRedirect /></OnboardedRoute></ProtectedRoute>
        } />

        <Route path="/app" element={
          <ProtectedRoute>
            <OnboardedRoute>
              <AppLayout />
            </OnboardedRoute>
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="aptitude" element={<Aptitude />} />
          <Route path="resume" element={<Resume />} />
          <Route path="interview" element={<InterviewPrep />} />
          <Route path="tests" element={<TakeTest />} />
          <Route path="ai-interview" element={<AIInterview />} />
          <Route path="companies" element={<Companies />} />
          <Route path="community" element={<Community />} />
          <Route path="messages"  element={<Messages />} />
          <Route path="friends"   element={<Navigate to="/app/community" replace />} />
          <Route path="resources" element={<Resources />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="requests" element={<Requests />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
          <Route path="history" element={<History />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
