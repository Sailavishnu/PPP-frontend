import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';

import Landing from './pages/Landing';
import Login from './pages/Login';
import VerifyEmail from './pages/VerifyEmail';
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
  return isAuthenticated ? children : <Navigate to="/" replace />;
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
      <Toaster 
        position="top-center"
        toastOptions={{
          // Default options for all toasts
          duration: 5000,
          style: {
            background: '#fff',
            color: '#1e2340',
            padding: '16px 24px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
            maxWidth: '500px',
            minWidth: '320px',
          },
          // Success toasts
          success: {
            duration: 3000,
            style: {
              background: '#10B981',
              color: '#fff',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10B981',
            },
          },
          // Error toasts - stay longer so users can read them
          error: {
            duration: 6000,
            style: {
              background: '#EF4444',
              color: '#fff',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#EF4444',
            },
          },
          // Loading toasts
          loading: {
            style: {
              background: '#6366F1',
              color: '#fff',
            },
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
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
