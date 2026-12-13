import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../../store/authStore';
import * as authService from '../../services/authService';
import { toast } from 'react-hot-toast';
import { Mail, Lock, User, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'google'
  const [authMethod, setAuthMethod] = useState('google'); // 'google' | 'email'
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  // Google OAuth Login
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const res = await authService.googleAuth({ access_token: tokenResponse.access_token });
        setAuth(res.data.user);
        toast.success('Welcome back!');
        if (res.data.needsProfile || !res.data.user.onboardingComplete) {
          navigate('/onboarding/1');
        } else {
          navigate('/app/home');
        }
        if (onClose) onClose();
      } catch (error) {
        console.error('Google login error:', error.response?.data || error);
        toast.error(error.response?.data?.message || 'Google sign in failed');
      } finally {
        setLoading(false);
      }
    },
    onError: (err) => {
      console.error('Google OAuth error:', err);
      toast.error('Google sign in popup failed or was closed');
    },
  });

  // Email/Password Register
  const handleRegister = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      await authService.register(formData);
      toast.success('Account created! Please check your email to verify your account.');
      if (onClose) onClose();
    } catch (error) {
      console.error('Register error:', error.response?.data || error);
      const errorMsg = error.response?.data?.message || 'Registration failed';
      toast.error(errorMsg);
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  // Email/Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const res = await authService.login({
        email: formData.email,
        password: formData.password,
      });
      setAuth(res.data.user);
      toast.success('Welcome back!');
      if (res.data.user.onboardingComplete) {
        navigate('/app/home');
      } else {
        navigate('/onboarding/1');
      }
      if (onClose) onClose();
    } catch (error) {
      console.error('Login error:', error.response?.data || error);
      const errorData = error.response?.data;
      
      if (errorData?.emailNotVerified) {
        toast.error('Please verify your email before logging in. Check your inbox!');
      } else if (errorData?.isGoogleUser) {
        toast.error('This account uses Google Sign-In. Please use the Google button.');
      } else {
        toast.error(errorData?.message || 'Invalid email or password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-[#13151E] rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-2xl p-8 animate-fade-in">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/20 mx-auto mb-4">
            P
          </div>
          <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">
            {mode === 'register' ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-[#3d4468] dark:text-[#8890A8]">
            {mode === 'register' 
              ? 'Start your placement preparation journey' 
              : 'Continue your placement preparation'}
          </p>
        </div>

        {/* Auth Method Toggle */}
        <div className="flex gap-2 mb-6 p-1 bg-[#F8F9FC] dark:bg-[#0C0E14] rounded-xl">
          <button
            type="button"
            onClick={() => setAuthMethod('google')}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${
              authMethod === 'google'
                ? 'bg-white dark:bg-[#1A1D2E] text-[#07090f] dark:text-[#F0F2FF] shadow-sm'
                : 'text-[#8890A8] hover:text-[#3d4468] dark:hover:text-[#E2E6F0]'
            }`}
          >
            <img 
              alt="Google" 
              className="w-5 h-5 inline mr-2" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRgNDa2iD05wT8SpyL7tZ-wWp7LQDe9oIVvNvZylQ8weVK4F0SmGlstIACO6GyQDiIDIZGyq9TFgzW2GmUlXkeXNZruU4o1sOqcgU_yozUViCz3FGu9qEa9c8f-KlFSW-Ek-WBHJloXjqsbhUJShfB7NNmeM0LfTIXF9pkLHOBr5ulrHdu1brZhXWY_1Dc_KdBSv7Ycd_bpbZKrk9cVntHxlUEoKJNF1vaK7A585BqB6EZk1h8RhTdDwNw4xcv8iiEE6JABsSTxOEH" 
            />
            Google
          </button>
          <button
            type="button"
            onClick={() => setAuthMethod('email')}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${
              authMethod === 'email'
                ? 'bg-white dark:bg-[#1A1D2E] text-[#07090f] dark:text-[#F0F2FF] shadow-sm'
                : 'text-[#8890A8] hover:text-[#3d4468] dark:hover:text-[#E2E6F0]'
            }`}
          >
            <Mail className="w-4 h-4 inline mr-2" />
            Email
          </button>
        </div>

        {/* Google Auth */}
        {authMethod === 'google' && (
          <div>
            <button
              onClick={() => googleLogin()}
              disabled={loading}
              className="w-full bg-white dark:bg-[#1A1D2E] hover:bg-gray-50 dark:hover:bg-[#272A38] border-2 border-[#E2E6F0] dark:border-[#272A38] text-[#07090f] dark:text-[#F0F2FF] font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-3 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <img 
                    alt="Google" 
                    className="w-6 h-6" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRgNDa2iD05wT8SpyL7tZ-wWp7LQDe9oIVvNvZylQ8weVK4F0SmGlstIACO6GyQDiIDIZGyq9TFgzW2GmUlXkeXNZruU4o1sOqcgU_yozUViCz3FGu9qEa9c8f-KlFSW-Ek-WBHJloXjqsbhUJShfB7NNmeM0LfTIXF9pkLHOBr5ulrHdu1brZhXWY_1Dc_KdBSv7Ycd_bpbZKrk9cVntHxlUEoKJNF1vaK7A585BqB6EZk1h8RhTdDwNw4xcv8iiEE6JABsSTxOEH" 
                  />
                  Continue with Google
                </>
              )}
            </button>
            <p className="text-xs text-center text-[#8890A8] mt-4">
              One-click sign in with your Google account
            </p>
          </div>
        )}

        {/* Email/Password Auth */}
        {authMethod === 'email' && (
          <form onSubmit={mode === 'register' ? handleRegister : handleLogin} className="space-y-4">
            
            {/* Name field (register only) */}
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8890A8]" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
                    placeholder="John Doe"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
            )}

            {/* Email field */}
            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8890A8]" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8890A8]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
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
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
              {mode === 'register' && (
                <p className="mt-1.5 text-xs text-[#8890A8]">
                  Min 8 characters, 1 uppercase, 1 lowercase, 1 number
                </p>
              )}
            </div>

            {/* Forgot Password Link */}
            {mode === 'login' && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => navigate('/forgot-password')}
                  className="text-sm text-indigo-500 hover:text-indigo-600 font-medium"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {mode === 'register' ? 'Creating account...' : 'Signing in...'}
                </>
              ) : (
                mode === 'register' ? 'Create Account' : 'Sign In'
              )}
            </button>

            {/* Toggle Mode */}
            <p className="text-center text-sm text-[#8890A8]">
              {mode === 'register' ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'register' ? 'login' : 'register');
                  setErrors({});
                }}
                className="text-indigo-500 hover:text-indigo-600 font-medium"
              >
                {mode === 'register' ? 'Sign in' : 'Create one'}
              </button>
            </p>
          </form>
        )}

        {/* Close button */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#8890A8] hover:text-[#3d4468] dark:hover:text-[#E2E6F0]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Terms */}
        <p className="text-xs text-center text-[#8890A8] mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
