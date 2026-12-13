import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as authService from '../services/authService';
import { toast } from 'react-hot-toast';
import { Mail, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    setLoading(true);

    try {
      const res = await authService.forgotPassword({ email });
      
      // If we get a success response with the email, user exists
      if (res.data.email) {
        setSubmitted(true);
        toast.success('OTP sent! Check your email.');
        
        // Redirect to reset password page after 2 seconds
        setTimeout(() => {
          navigate('/reset-password', { state: { email } });
        }, 2000);
      } else {
        // Generic response - user may not exist
        toast.error('If this email is registered, you will receive an OTP. Please check your inbox or sign up first.');
        setSubmitted(false);
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      const errorMessage = error.response?.data?.message;
      
      // Check if it's a Google user
      if (errorMessage && errorMessage.includes('Google Sign-In')) {
        toast.error('This account uses Google Sign-In. Please use "Continue with Google" button on the login page.');
      } else {
        // For security, don't reveal if email exists
        toast.error('Email not found. Please sign up first or check your email address.');
      }
      setSubmitted(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#8890A8] hover:text-[#3d4468] dark:hover:text-[#E2E6F0] mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to Sign In</span>
        </button>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/20 mx-auto mb-4">
            P
          </div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
            Reset Your Password
          </h1>
          <p className="text-[#3d4468] dark:text-[#8890A8]">
            Enter your email to receive a password reset OTP
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-[#13151E] p-8 rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-sm">
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Info Box */}
              <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl p-4">
                <p className="text-sm text-indigo-700 dark:text-indigo-400">
                  💡 We'll send a 6-digit OTP to your email. The OTP will be valid for 10 minutes.
                </p>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8890A8]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF] disabled:opacity-50"
                    placeholder="you@example.com"
                    autoFocus
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  'Send Reset OTP'
                )}
              </button>

              {/* Help Text */}
              <div className="bg-[#F8F9FC] dark:bg-[#0C0E14] rounded-xl p-4 border border-[#E2E6F0] dark:border-[#272A38]">
                <p className="text-xs text-[#8890A8] mb-2">
                  <strong className="text-[#3d4468] dark:text-[#E2E6F0]">Note:</strong>
                </p>
                <ul className="text-xs text-[#8890A8] space-y-1 ml-4">
                  <li>• If you signed up with Google, use "Continue with Google" instead</li>
                  <li>• Check your spam folder if you don't see the email</li>
                  <li>• The OTP expires in 10 minutes</li>
                </ul>
              </div>
            </form>
          ) : (
            <div className="text-center py-6">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <CheckCircle className="w-20 h-20 text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
                OTP Sent!
              </h2>
              <p className="text-[#3d4468] dark:text-[#8890A8] mb-4">
                Check your email for the 6-digit OTP code.
              </p>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                <p className="text-sm text-green-700 dark:text-green-400">
                  Redirecting to reset password page...
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Alternative Actions */}
        {!submitted && (
          <div className="mt-6 text-center">
            <p className="text-sm text-[#8890A8]">
              Remember your password?{' '}
              <button
                onClick={() => navigate('/')}
                className="text-indigo-500 hover:text-indigo-600 font-medium"
              >
                Sign in
              </button>
            </p>
          </div>
        )}

        {/* Support */}
        <p className="text-center text-xs text-[#8890A8] mt-6">
          Having trouble? Contact support at support@ppp.com
        </p>
      </div>
    </div>
  );
}
