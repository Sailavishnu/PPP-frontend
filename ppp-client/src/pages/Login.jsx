import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../store/authStore';
import * as authService from '../services/authService';
import { toast } from 'react-hot-toast';
import { Eye, EyeOff, Loader2, Mail, Lock, User as UserIcon, ArrowLeft } from 'lucide-react';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'verify-otp'
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const setAuth = useAuthStore((s) => s.setAuth);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // If already authenticated, redirect to app
  useEffect(() => {
    if (isAuthenticated) {
      console.log('User already authenticated, redirecting to /app/home');
      navigate('/app/home', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Log when component mounts/unmounts
  useEffect(() => {
    console.log('Login page mounted, current route:', location.pathname);
    return () => {
      console.log('Login page unmounting');
    };
  }, [location]);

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
    // More permissive email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      console.log('Email validation failed for:', email);
      return 'Please enter a valid email';
    }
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
      console.log('Google OAuth success');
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
      } catch (error) {
        console.log('Google OAuth error:', error);
        setLoading(false);
        toast.error(error.response?.data?.message || 'Google sign in failed');
        // Stay on this page - do NOT navigate
      }
    },
    onError: (error) => {
      console.log('Google OAuth popup error:', error);
      setLoading(false);
      toast.error('Google sign in failed or was cancelled');
      // Stay on this page - do NOT navigate
    },
  });

  // Email/Password Register
  const handleRegister = async (e) => {
    e.preventDefault();
    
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
      setLoading(false);
      toast.success('OTP sent to your email! Please check your inbox.');
      setMode('verify-otp');
      setFormData({ ...formData, password: '' });
    } catch (error) {
      setLoading(false);
      const errorData = error.response?.data;
      
      // Handle backend validation errors (Joi)
      if (errorData?.details && Array.isArray(errorData.details)) {
        console.log('Backend validation errors:', errorData.details);
        const validationErrors = { name: '', email: '', password: '', otp: '' };
        errorData.details.forEach(detail => {
          if (detail.path === 'name') {
            validationErrors.name = detail.message;
            toast.error(detail.message);
          } else if (detail.path === 'email') {
            validationErrors.email = detail.message;
            toast.error(detail.message);
          } else if (detail.path === 'password') {
            validationErrors.password = detail.message;
            toast.error(detail.message);
          }
        });
        setErrors(validationErrors);
        return;
      }
      
      const errorMessage = errorData?.message || 'Registration failed. Please try again.';
      toast.error(errorMessage);
      
      if (errorMessage.toLowerCase().includes('already registered') || errorMessage.toLowerCase().includes('already exists')) {
        setErrors({ name: '', email: 'This email is already registered', password: '', otp: '' });
      }
    }
  };

  // Email/Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    console.log('Login attempt started');
    
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    
    setErrors({ name: '', email: emailError, password: passwordError, otp: '' });
    
    if (emailError || passwordError) {
      console.log('Validation failed:', { emailError, passwordError });
      // Show specific error in toast
      if (emailError) toast.error(emailError);
      if (passwordError) toast.error(passwordError);
      return;
    }

    setLoading(true);
    console.log('Submitting login...');
    
    try {
      const res = await authService.login({
        email: formData.email,
        password: formData.password,
      });
      
      console.log('Login successful:', res.data);
      setAuth(res.data.user);
      setLoading(false);
      toast.success('Welcome back!');
      navigate('/app/home');
      
    } catch (error) {
      console.log('Login error:', error.response?.data);
      setLoading(false);
      const errorData = error.response?.data;
      
      // Handle backend validation errors (Joi)
      if (errorData?.details && Array.isArray(errorData.details)) {
        console.log('Backend validation errors:', errorData.details);
        const validationErrors = { name: '', email: '', password: '', otp: '' };
        errorData.details.forEach(detail => {
          if (detail.path === 'email') {
            validationErrors.email = detail.message;
            toast.error(detail.message);
          } else if (detail.path === 'password') {
            validationErrors.password = detail.message;
            toast.error(detail.message);
          }
        });
        setErrors(validationErrors);
        return;
      }
      
      if (errorData?.emailNotRegistered) {
        console.log('Email not registered, switching to signup mode');
        toast.error('Email not registered. Please sign up first.');
        setMode('register');
        setFormData({ ...formData, password: '' }); // Clear password for signup
        setErrors({
          name: '',
          email: '',
          password: '',
          otp: '',
        });
      } else if (errorData?.emailNotVerified) {
        console.log('Email not verified, switching to OTP mode');
        toast.error('Please verify your email first');
        setMode('verify-otp');
        authService.resendOTP({ email: formData.email })
          .then(() => toast.success('OTP sent to your email'))
          .catch(() => toast.error('Failed to send OTP'));
      } else if (errorData?.isGoogleUser) {
        console.log('User is Google OAuth user');
        toast.error('This account uses Google Sign-In. Please use the Google button below.');
      } else {
        console.log('Invalid credentials');
        const errorMessage = errorData?.message || 'Invalid email or password. Please try again.';
        toast.error(errorMessage);
        
        setErrors({
          name: '',
          email: 'Check your credentials',
          password: 'Check your credentials',
          otp: '',
        });
      }
      
      // Explicitly stay on this page - do NOT navigate
      console.log('Staying on login page after error');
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
      setLoading(false);
      toast.success('Email verified!');
      navigate('/app/home');
    } catch (error) {
      setLoading(false);
      toast.error(error.response?.data?.message || 'Invalid OTP');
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
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        {/* Back to Home */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-medium">Back to Home</span>
        </button>

        {/* Login Card */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8">
          
          {/* Logo */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
              <div className="text-white font-bold text-xl">P</div>
            </div>
            <span className="text-xl font-bold text-gray-900">PPP</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {mode === 'verify-otp' ? 'Verify Email' : mode === 'register' ? 'Create Account' : 'Welcome back'}
          </h2>
          <p className="text-gray-600 text-sm mb-8">
            {mode === 'verify-otp' ? 'Enter the 6-digit code sent to your email' : 'Continue your placement journey'}
          </p>

          {/* OTP Verification Mode */}
          {mode === 'verify-otp' && (
            <form onSubmit={handleVerifyOTP} noValidate className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Verification Code
                </label>
                <input
                  type="text"
                  name="otp"
                  value={formData.otp}
                  onChange={handleInputChange}
                  maxLength={6}
                  className={`w-full px-4 py-4 rounded-xl bg-gray-50 border ${
                    errors.otp ? 'border-red-500' : 'border-gray-200'
                  } outline-none text-center text-2xl tracking-[0.5em] font-mono text-gray-900 focus:border-indigo-500 focus:bg-white transition-all`}
                  placeholder="000000"
                  autoFocus
                />
                {errors.otp && (
                  <p className="mt-2 text-sm text-red-600">{errors.otp}</p>
                )}
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Code sent to {formData.email}
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Continue'}
              </button>

              <div className="text-center space-y-2">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={loading}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                >
                  Didn't receive code? Resend
                </button>
                <p className="text-xs text-gray-500">Wait 5 minutes between resends</p>
              </div>

              <button
                type="button"
                onClick={() => setMode('login')}
                className="w-full text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                ← Back to login
              </button>
            </form>
          )}

          {/* Login/Register Mode */}
          {mode !== 'verify-otp' && (
            <form onSubmit={mode === 'login' ? handleLogin : handleRegister} noValidate className="space-y-5">
              {mode === 'register' && (
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border ${
                        errors.name ? 'border-red-500' : 'border-gray-200'
                      } outline-none text-gray-900 focus:border-indigo-500 focus:bg-white transition-all`}
                      placeholder="John Doe"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border ${
                      errors.email ? 'border-red-500' : 'border-gray-200'
                    } outline-none text-gray-900 focus:border-indigo-500 focus:bg-white transition-all`}
                    placeholder="you@example.com"
                    autoFocus={mode === 'login'}
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-12 py-4 rounded-xl bg-gray-50 border ${
                      errors.password ? 'border-red-500' : 'border-gray-200'
                    } outline-none text-gray-900 focus:border-indigo-500 focus:bg-white transition-all`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-600">{errors.password}</p>
                )}
              </div>

              {mode === 'login' && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-gray-600 cursor-pointer">
                    <input type="checkbox" className="mr-2 accent-indigo-500" />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() => navigate('/forgot-password')}
                    className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-4 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center shadow-lg"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : mode === 'login' ? 'Log in' : 'Sign up'}
              </button>

              {/* Sign up / Log in link */}
              <div className="text-center text-base">
                <span className="text-gray-600">
                  {mode === 'login' ? 'New to PPP?' : 'Already have an account?'}
                </span>{' '}
                <button
                  type="button"
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-indigo-600 hover:text-indigo-700 font-bold text-lg underline transition-colors"
                >
                  {mode === 'login' ? 'Sign up' : 'Log in'}
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-white text-gray-500">or continue with</span>
                </div>
              </div>

              {/* Google Button */}
              <button
                type="button"
                onClick={() => googleLogin()}
                disabled={loading}
                className="w-full bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm"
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
      </div>
    </div>
  );
}
