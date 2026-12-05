import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import * as authService from '../services/authService';
import { CheckCircle, XCircle, Loader2, Mail } from 'lucide-react';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  
  const [status, setStatus] = useState('verifying'); // 'verifying' | 'success' | 'error'
  const [message, setMessage] = useState('');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (!token) {
      setStatus('error');
      setMessage('Invalid verification link. No token provided.');
      return;
    }

    // Verify the email token
    const verifyEmail = async () => {
      try {
        const res = await authService.verifyEmail({ token });
        setStatus('success');
        setMessage('Email verified successfully! Welcome to PPP.');
        
        // Auto-login user after verification
        if (res.data.user) {
          setAuth(res.data.user);
          
          // Start countdown redirect
          const interval = setInterval(() => {
            setCountdown((prev) => {
              if (prev <= 1) {
                clearInterval(interval);
                // Redirect to onboarding
                navigate('/onboarding/1');
                return 0;
              }
              return prev - 1;
            });
          }, 1000);
        }
      } catch (error) {
        console.error('Email verification error:', error);
        setStatus('error');
        setMessage(
          error.response?.data?.message || 
          'Email verification failed. The link may be invalid or expired.'
        );
      }
    };

    verifyEmail();
  }, [searchParams, setAuth, navigate]);

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/20 mx-auto mb-4">
            P
          </div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">
            Placement Prep Platform
          </h1>
        </div>

        {/* Status Card */}
        <div className="bg-white dark:bg-[#13151E] p-8 rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-sm">
          
          {/* Verifying State */}
          {status === 'verifying' && (
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <Loader2 className="w-20 h-20 text-indigo-500 animate-spin" />
              </div>
              <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
                Verifying Your Email
              </h2>
              <p className="text-[#3d4468] dark:text-[#8890A8]">
                Please wait while we verify your email address...
              </p>
            </div>
          )}

          {/* Success State */}
          {status === 'success' && (
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <CheckCircle className="w-20 h-20 text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
                Email Verified!
              </h2>
              <p className="text-[#3d4468] dark:text-[#8890A8] mb-6">
                {message}
              </p>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-6">
                <p className="text-sm text-green-700 dark:text-green-400">
                  Redirecting to onboarding in <strong>{countdown}</strong> seconds...
                </p>
              </div>
              <button
                onClick={() => navigate('/onboarding/1')}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all hover:scale-[1.02]"
              >
                Continue to Onboarding
              </button>
            </div>
          )}

          {/* Error State */}
          {status === 'error' && (
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <XCircle className="w-20 h-20 text-red-500" />
              </div>
              <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
                Verification Failed
              </h2>
              <p className="text-[#3d4468] dark:text-[#8890A8] mb-6">
                {message}
              </p>
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-red-700 dark:text-red-400 mb-1">
                      What to do next:
                    </p>
                    <ul className="text-xs text-red-600 dark:text-red-400 space-y-1">
                      <li>• Check if the link was copied correctly</li>
                      <li>• Request a new verification email</li>
                      <li>• Contact support if the issue persists</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/')}
                  className="flex-1 bg-[#F8F9FC] dark:bg-[#0C0E14] hover:bg-[#E2E6F0] dark:hover:bg-[#272A38] text-[#07090f] dark:text-[#F0F2FF] font-semibold py-3.5 rounded-xl transition-all border border-[#E2E6F0] dark:border-[#272A38]"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => navigate('/?action=register')}
                  className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all hover:scale-[1.02]"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Help Text */}
        <p className="text-center text-xs text-[#8890A8] mt-6">
          Need help? Contact support at support@ppp.com
        </p>
      </div>
    </div>
  );
}
