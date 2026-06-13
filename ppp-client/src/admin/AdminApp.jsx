import { Navigate, Route, Routes } from 'react-router-dom';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import AdminLayout from './layout/AdminLayout';
import Analytics from './pages/Analytics';
import ContentPlaceholder from './pages/ContentPlaceholder';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Support from './pages/Support';
import Requests from './pages/Requests';
import UserDetail from './pages/UserDetail';
import Users from './pages/Users';

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="users/:id" element={<UserDetail />} />
          <Route path="support" element={<Support />} />
          <Route path="requests" element={<Requests />} />
          <Route path="content" element={<ContentPlaceholder />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="login" replace />} />
    </Routes>
  );
}
