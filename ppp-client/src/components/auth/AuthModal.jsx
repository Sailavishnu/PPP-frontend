import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../../store/authStore';
import * as authService from '../../services/authService';
import { toast } from 'react-hot-toast';
import { Eye, EyeOff, Loader2, Mail, Lock, User as UserIcon } from 'lucide-react';

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'verify-otp'
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    otp: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    otp: '',
  });

  // Validation functions
  const validateName = (name) => {
    if (!name.trim()) return 'Name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    if (!/^[a-zA-Z\s]+$/.test(name)) return 'Name can only contain letters';
    return '';
  };

  const validateEmail = (email) => {
    if (!email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/(?=.*[a-z])/.test(password)) return 'Password must contain a lowercase letter';
    if (!/(?=.*[A-Z])/.test(password)) return 'Password must contain an uppercase letter';
    if (!/(?=.*\d)/.test(password)) return 'Password must contain a number';
    return '';
  };

  const validateOTP = (otp) => {
    if (!otp) return 'OTP is required';
    if (otp.length !== 6) return 'OTP must be 6 digits';
    if (!/^\d{6}$/.test(otp)) return 'OTP must contain only numbers';
    return '';
  };

  // Google OAuth
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const res = await authService.googleAuth({ access_token: tokenResponse.access_token });
        setAuth(res.data.user);
        toast.success('Welcome!');
        if (res.data.needsProfile || !res.data.user.onboardingComplete) {
          navigate('/onboarding/1');
        } else {
          navigate('/app/home');
        }
        if (onClose) onClose();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Google sign in failed');
      } finally {
        setLoading(false);
      }
    },
    onError: () => toast.error('Google sign in failed'),
  });

  // Email/Password Register
  const handleRegister = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    
    setErrors({ name: nameError, email: emailError, password: passwordError, otp: '' });
    
    if (nameError || emailError || passwordError) {
      return;
    }

    setLoading(true);
    
    try {
      await authService.register(formData);
      
      // Success path
      setLoading(false);
      toast.success('OTP sent to your email! Please check your inbox.');
      setMode('verify-otp');
      setFormData({ ...formData, password: '' });
      
    } catch (error) {
      // Error path - immediately stop loading
      setLoading(false);
      
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(errorMessage);
      
      // If email already registered, highlight email field
      if (errorMessage.toLowerCase().includes('already registered') || errorMessage.toLowerCase().includes('already exists')) {
        setErrors({ name: '', email: 'This email is already registered', password: '', otp: '' });
      }
      
      // DON'T close modal, stay on register form
    }
  };

  // Email/Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Validate fields
    const emailError = validateEmail(formData.email);
    const passwordError = formData.password ? '' : 'Password is required';
    
    setErrors({ name: '', email: emailError, password: passwordError, otp: '' });
    
    if (emailError || passwordError) {
      return;
    }

    setLoading(true);
    
    try {
      const res = await authService.login({
        email: formData.email,
        password: formData.password,
      });
      
      // Success path
      setAuth(res.data.user);
      setLoading(false);
      toast.success('Welcome back!');
      
      // Close modal and navigate only after successful login
      setTimeout(() => {
        if (onClose) onClose();
        navigate('/app/home');
      }, 100);
      
    } catch (error) {
      // Error path - immediately stop loading
      setLoading(false);
      
      const errorData = error.response?.data;
      
      // Handle specific error types
      if (errorData?.emailNotVerified) {
        toast.error('Please verify your email first');
        setMode('verify-otp');
        authService.resendOTP({ email: formData.email })
          .then(() => toast.success('OTP sent to your email'))
          .catch(() => toast.error('Failed to send OTP'));
      } else if (errorData?.isGoogleUser) {
        toast.error('This account uses Google Sign-In. Please use the Google button below.');
      } else {
        // Invalid credentials - show error and highlight fields
        const errorMessage = errorData?.message || 'Invalid email or password. Please try again.';
        toast.error(errorMessage);
        
        setErrors({
          name: '',
          email: 'Check your credentials',
          password: 'Check your credentials',
          otp: '',
        });
      }
      
      // DON'T close modal, DON'T navigate
      // Component stays mounted, user can retry
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    
    const otpError = validateOTP(formData.otp);
    setErrors({ name: '', email: '', password: '', otp: otpError });
    
    if (otpError) {
      return;
    }

    setLoading(true);
    try {
      const res = await authService.verifyOTP({
        email: formData.email,
        otp: formData.otp,
      });
      setAuth(res.data.user);
      toast.success('Email verified!');
      navigate('/app/home');
      if (onClose) onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    setLoading(true);
    try {
      await authService.resendOTP({ email: formData.email });
      toast.success('New OTP sent!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-[#13151E] rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-xl p-8 relative animate-slideUp">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-all"
        >
          ✕
        </button>

        {/* Logo */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center">
            <div className="text-indigo-500 font-bold text-xl">P</div>
          </div>
          <span className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">PPP</span>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
          {mode === 'verify-otp' ? 'Verify Email' : mode === 'register' ? 'Create Account' : 'Welcome back'}
        </h2>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-8">
          {mode === 'verify-otp' ? 'Enter the 6-digit code sent to your email' : 'Continue your placement journey'}
        </p>

        {/* OTP Verification Mode */}
        {mode === 'verify-otp' && (
          <form onSubmit={handleVerifyOTP} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] mb-2">
                Verification Code
              </label>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleInputChange}
                maxLength={6}
                className={`w-full px-4 py-4 rounded-xl bg-white dark:bg-[#13151E] border ${
                  errors.otp ? 'border-red-500 dark:border-red-500' : 'border-[#E2E6F0] dark:border-[#272A38]'
                } outline-none text-center text-2xl tracking-[0.5em] font-mono text-[#07090f] dark:text-[#F0F2FF] focus:border-indigo-500 dark:focus:border-indigo-400 transition-all`}
                placeholder="000000"
              />
              {errors.otp && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.otp}</p>
              )}
              <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-2 text-center">
                Code sent to {formData.email}
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg shadow-indigo-500/20"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Continue'}
            </button>

            <div className="text-center space-y-2">
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={loading}
                className="text-sm text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-colors"
              >
                Didn't receive code? Resend
              </button>
              <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">Wait 5 minutes between resends</p>
            </div>

            <button
              type="button"
              onClick={() => setMode('login')}
              className="w-full text-sm text-[#3d4468] dark:text-[#8890A8] hover:text-[#07090f] dark:hover:text-[#F0F2FF] transition-colors"
            >
              ← Back to login
            </button>
          </form>
        )}

        {/* Login/Register Mode */}
        {mode !== 'verify-otp' && (
          <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="space-y-5">
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-4 rounded-xl bg-white dark:bg-[#13151E] border ${
                      errors.name ? 'border-red-500 dark:border-red-500' : 'border-[#E2E6F0] dark:border-[#272A38]'
                    } outline-none text-[#07090f] dark:text-[#F0F2FF] focus:border-indigo-500 dark:focus:border-indigo-400 transition-all`}
                    placeholder="John Doe"
                  />
                </div>
                {errors.name && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-4 py-4 rounded-xl bg-white dark:bg-[#13151E] border ${
                    errors.email ? 'border-red-500 dark:border-red-500' : 'border-[#E2E6F0] dark:border-[#272A38]'
                  } outline-none text-[#07090f] dark:text-[#F0F2FF] focus:border-indigo-500 dark:focus:border-indigo-400 transition-all`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-12 py-4 rounded-xl bg-white dark:bg-[#13151E] border ${
                    errors.password ? 'border-red-500 dark:border-red-500' : 'border-[#E2E6F0] dark:border-[#272A38]'
                  } outline-none text-[#07090f] dark:text-[#F0F2FF] focus:border-indigo-500 dark:focus:border-indigo-400 transition-all`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.password}</p>
              )}
            </div>

            {mode === 'login' && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-[#3d4468] dark:text-[#8890A8] cursor-pointer">
                  <input type="checkbox" className="mr-2 accent-indigo-500" />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => navigate('/forgot-password')}
                  className="text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-4 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center shadow-lg shadow-indigo-500/20"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : mode === 'login' ? 'Log in' : 'Sign up'}
            </button>

            {/* Sign up / Log in link (Option 2 placement) */}
            <div className="text-center text-base">
              <span className="text-[#3d4468] dark:text-[#8890A8]">
                {mode === 'login' ? 'New to PPP?' : 'Already have an account?'}
              </span>{' '}
              <button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 font-bold text-lg underline transition-colors"
              >
                {mode === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </div>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E2E6F0] dark:border-[#272A38]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white dark:bg-[#13151E] text-[#3d4468] dark:text-[#8890A8]">or continue with</span>
              </div>
            </div>

            {/* Google Button */}
            <button
              type="button"
              onClick={() => googleLogin()}
              disabled={loading}
              className="w-full bg-white dark:bg-[#1A1D2E] hover:bg-gray-50 dark:hover:bg-[#20243A] border border-[#E2E6F0] dark:border-[#272A38] text-[#07090f] dark:text-[#F0F2FF] font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
          </form>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
