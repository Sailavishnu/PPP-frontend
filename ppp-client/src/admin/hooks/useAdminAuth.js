import { useContext } from 'react';
import { AdminAuthContext } from '../context/adminAuthContextValue';

/**
 * useAdminAuth
 * Convenience hook for consuming AdminAuthContext.
 * Returns: { isAuthenticated, loading, adminId, loginAdmin, logoutAdmin }
 */
export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return ctx;
};
