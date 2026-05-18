import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useAuthStore } from '../store/authStore';
import { login } from '../services/authService';

export default function Login() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login({ email: form.email, password: form.password });
      setAuth(res.data.user, res.data.token);
      navigate(res.data.user.onboardingComplete ? '/app/dashboard' : '/onboarding/1');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex">
      {/* Form side */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <Link to="/" className="text-2xl font-bold gradient-text mb-10">PPP</Link>
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-1">Welcome back</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-8">Log in to continue your placement prep</p>

          <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13151E] text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] hover:bg-[#F1F3F9] dark:hover:bg-[#1A1D28] transition-colors mb-6">
            <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/><path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/><path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/><path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/></svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-[#E2E6F0] dark:bg-[#272A38]" />
            <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">OR</span>
            <div className="flex-1 h-px bg-[#E2E6F0] dark:bg-[#272A38]" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 text-sm">{error}</div>}
            <Input label="Email Address" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
            <div className="relative">
              <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
              <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 bottom-2.5 text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]">
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-indigo-500 hover:text-indigo-600">Forgot password?</Link>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Logging in…' : 'Log In'}
            </Button>
          </form>

          <p className="text-center text-sm text-[#3d4468] dark:text-[#8890A8] mt-6">
            Don't have an account? <Link to="/signup" className="text-indigo-500 hover:text-indigo-600 font-medium">Sign up free</Link>
          </p>
        </div>
      </div>

      {/* Quote side */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-indigo-600 to-violet-700 items-center justify-center p-12">
        <div className="max-w-sm text-white">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-bold mb-6">K</div>
          <blockquote className="text-lg leading-relaxed mb-6 opacity-90">"The roadmap kept me on track when I felt overwhelmed. I followed it daily for 3 months and landed Infosys on day 1."</blockquote>
          <div>
            <div className="font-semibold">Karthik S.</div>
            <div className="text-sm opacity-75">Infosys Systems Engineer · VIT Chennai</div>
          </div>
        </div>
      </div>
    </div>
  );
}
