import { useCallback, useEffect, useRef, useState } from 'react';
import {
  loginAdmin as loginRequest,
  logoutAdmin as logoutRequest,
  verifyAdminSession,
} from '../services/adminService';
import { AdminAuthContext } from './adminAuthContextValue';

const LEGACY_ADMIN_TOKEN_KEYS = ['admin_token'];

function clearLegacyAdminStorage() {
  LEGACY_ADMIN_TOKEN_KEYS.forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage access errors in hardened/private browsing contexts.
    }
  });
}

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const sessionRequestRef = useRef(0);

  const applySessionResponse = useCallback((response, requestId) => {
    if (requestId !== sessionRequestRef.current) {
      return false;
    }

    setAdmin(response.authenticated ? response.admin : null);
    setIsAuthenticated(Boolean(response.authenticated));

    if (!response.authenticated) {
      clearLegacyAdminStorage();
    }

    return Boolean(response.authenticated);
  }, []);

  const hydrateSession = useCallback(async () => {
    const requestId = sessionRequestRef.current + 1;
    sessionRequestRef.current = requestId;

    try {
      const response = await verifyAdminSession();
      return applySessionResponse(response, requestId);
    } catch {
      if (requestId === sessionRequestRef.current) {
        setAdmin(null);
        setIsAuthenticated(false);
        clearLegacyAdminStorage();
      }
      return false;
    } finally {
      if (requestId === sessionRequestRef.current) {
        setLoading(false);
      }
    }
  }, [applySessionResponse]);

  const signIn = useCallback(async (credentials) => {
    const response = await loginRequest(credentials);
    clearLegacyAdminStorage();
    const authenticated = await hydrateSession();

    if (!authenticated) {
      throw new Error('Unable to start admin session.');
    }

    return response.admin;
  }, [hydrateSession]);

  const signOut = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      clearLegacyAdminStorage();
      setAdmin(null);
      setIsAuthenticated(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;
    const requestId = sessionRequestRef.current + 1;
    sessionRequestRef.current = requestId;

    verifyAdminSession()
      .then((response) => {
        if (!isActive) return;
        applySessionResponse(response, requestId);
      })
      .catch(() => {
        if (!isActive) return;
        if (requestId === sessionRequestRef.current) {
          setAdmin(null);
          setIsAuthenticated(false);
          clearLegacyAdminStorage();
        }
      })
      .finally(() => {
        if (isActive && requestId === sessionRequestRef.current) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [applySessionResponse]);

  useEffect(() => {
    const handleUnauthorized = () => {
      clearLegacyAdminStorage();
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
