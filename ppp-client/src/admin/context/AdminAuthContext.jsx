import { useCallback, useEffect, useState } from 'react';
import {
  loginAdmin as loginRequest,
  logoutAdmin as logoutRequest,
  verifyAdminSession,
} from '../services/adminService';
import { AdminAuthContext } from './adminAuthContextValue';

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const hydrateSession = useCallback(async () => {
    try {
      const response = await verifyAdminSession();
      setAdmin(response.authenticated ? response.admin : null);
      setIsAuthenticated(Boolean(response.authenticated));
    } catch {
      setAdmin(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = useCallback(async (credentials) => {
    const response = await loginRequest(credentials);
    setAdmin(response.admin);
    setIsAuthenticated(true);
    return response.admin;
  }, []);

  const signOut = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setAdmin(null);
      setIsAuthenticated(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    verifyAdminSession()
      .then((response) => {
        if (!isActive) return;
        setAdmin(response.authenticated ? response.admin : null);
        setIsAuthenticated(Boolean(response.authenticated));
      })
      .catch(() => {
        if (!isActive) return;
        setAdmin(null);
        setIsAuthenticated(false);
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      setAdmin(null);
      setIsAuthenticated(false);
    };

    window.addEventListener('admin:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('admin:unauthorized', handleUnauthorized);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        adminEmail: admin?.email || '',
        isAuthenticated,
        loading,
        loginAdmin: signIn,
        logoutAdmin: signOut,
        refreshSession: hydrateSession,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}
