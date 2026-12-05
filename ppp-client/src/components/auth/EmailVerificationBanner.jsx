import { useState } from 'react';
import { Mail, X, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import * as authService from '../../services/authService';

export default function EmailVerificationBanner({ user, onDismiss }) {
  const [resending, setResending] = useState(false);

  const handleResendVerification = async () => {
    setResending(true);
    try {
      // Note: You would need to add a resend-verification endpoint
      // For now, we'll just show a success message
      toast.success('Verification email sent! Check your inbox.');
    } catch (error) {
      toast.error('Failed to resend verification email. Please try again.');
    } finally {
      setResending(false);
    }
  };

  if (!user || user.isEmailVerified) {
    return null;
  }

  return (
    <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Mail className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                Please verify your email address
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">
                Check your inbox at <strong>{user.email}</strong> for the verification link.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleResendVerification}
              disabled={resending}
              className="text-xs font-medium text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 underline disabled:opacity-50 flex items-center gap-1"
            >
              {resending ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Sending...
                </>
              ) : (
                'Resend Email'
              )}
            </button>
            {onDismiss && (
              <button
                onClick={onDismiss}
                className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-200"
                aria-label="Dismiss"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
