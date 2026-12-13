import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import * as authService from '../services/authService';
import { toast } from 'react-hot-toast';
import { Lock, Eye, EyeOff, Loader2, CheckCircle, ArrowLeft, Hash } from 'lucide-react';

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = location.state?.email || '';

  // Redirect if user didn't come from forgot password page
  const [shouldRedirect, setShouldRedirect] = useState(!emailFromState);

  const [formData, setFormData] = useState({
    email: emailFromState,
    otp: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [errors, setErrors] = useState({});

  // If no email was passed, redirect to forgot password
  if (shouldRedirect) {
    return (
      <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white dark:bg-[#13151E] p-8 rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-sm text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-4">
            Invalid Access
          </h2>
          <p className="text-[#3d4468] dark:text-[#8890A8] mb-6">
            To reset your password, you must first request an OTP from the forgot password page.
          </p>
          <button
            onClick={() => navigate('/forgot-password')}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all"
          >
            Go to Forgot Password
          </button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    }

    if (!formData.otp.trim()) {
      newErrors.otp = 'OTP is required';
    } else if (!/^\d{6}$/.test(formData.otp)) {
      newErrors.otp = 'OTP must be 6 digits';
    }

    if (!formData.newPassword) {
      newErrors.newPassword = 'Password is required';
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.newPassword)) {
      newErrors.newPassword = 'Password must contain uppercase, lowercase, and number';
    }

    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await authService.resetPassword({
        email: formData.email,
        otp: formData.otp,
        newPassword: formData.newPassword,
      });

      setSuccess(true);
      toast.success('Password reset successful!');

      // Countdown redirect to login
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            navigate('/');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      console.error('Reset password error:', error);
      const errorMsg = error.response?.data?.message || 'Failed to reset password';
      toast.error(errorMsg);

      if (errorMsg.includes('OTP')) {
        setErrors({ otp: 'Invalid or expired OTP' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!formData.email) {
      toast.error('Please enter your email address');
      return;
    }

    try {
      await authService.forgotPassword({ email: formData.email });
      toast.success('New OTP sent to your email!');
    } catch (error) {
      toast.error('Failed to resend OTP. Please try again.');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-[#13151E] p-8 rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-sm text-center">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <CheckCircle className="w-20 h-20 text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
              Password Reset Successful!
            </h2>
            <p className="text-[#3d4468] dark:text-[#8890A8] mb-6">
              Your password has been updated. You can now log in with your new password.
            </p>
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-6">
              <p className="text-sm text-green-700 dark:text-green-400">
                Redirecting to login in <strong>{countdown}</strong> seconds...
              </p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all hover:scale-[1.02]"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/forgot-password')}
          className="flex items-center gap-2 text-[#8890A8] hover:text-[#3d4468] dark:hover:text-[#E2E6F0] mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/20 mx-auto mb-4">
            P
          </div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
            Reset Password
          </h1>
          <p className="text-[#3d4468] dark:text-[#8890A8]">
            Enter the OTP from your email and create a new password
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-[#13151E] p-8 rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                readOnly
                disabled
                className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#1A1D2E] border border-[#E2E6F0] dark:border-[#272A38] text-[#07090f] dark:text-[#F0F2FF] cursor-not-allowed opacity-75"
                placeholder="you@example.com"
              />
              <p className="mt-1.5 text-xs text-[#8890A8]">
                Email cannot be changed
              </p>
            </div>

            {/* OTP Field */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0]">
                  6-Digit OTP
                </label>
                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="text-xs text-indigo-500 hover:text-indigo-600 font-medium"
                >
                  Resend OTP
                </button>
              </div>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8890A8]" />
                <input
                  type="text"
                  name="otp"
                  value={formData.otp}
                  onChange={handleInputChange}
                  required
                  maxLength={6}
                  pattern="\d{6}"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF] text-center text-2xl font-mono tracking-widest"
                  placeholder="000000"
                />
              </div>
              {errors.otp && <p className="mt-1 text-xs text-red-500">{errors.otp}</p>}
              <p className="mt-2 text-xs text-[#8890A8]">
                OTP expires in 10 minutes
              </p>
            </div>

            {/* New Password Field */}
            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8890A8]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  required
                  minLength={8}
                  className="w-full pl-11 pr-11 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8890A8] hover:text-[#3d4468] dark:hover:text-[#E2E6F0]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.newPassword && <p className="mt-1 text-xs text-red-500">{errors.newPassword}</p>}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                Confirm New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8890A8]" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-11 pr-11 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8890A8] hover:text-[#3d4468] dark:hover:text-[#E2E6F0]"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Resetting Password...
                </>
              ) : (
                'Reset Password'
              )}
            </button>
          </form>
        </div>

        {/* Help Text */}
        <p className="text-center text-xs text-[#8890A8] mt-6">
          Need help? Contact support at support@ppp.com
        </p>
      </div>
    </div>
  );
}
