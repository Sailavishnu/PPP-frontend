import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, BookOpen, Trophy, Users, Zap } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { MOCK_USER } from '../data/mockData';

const FEATURES = [
  { icon: BookOpen, text: 'Personalised DSA roadmap' },
  { icon: Trophy,   text: 'XP ranks — Bronze to Legend' },
  { icon: Users,    text: 'Friend circle & leaderboard' },
  { icon: Zap,      text: 'AI mock interviews & resume check' },
];

export default function AuthPage() {
  const location = useLocation();
  const navigate  = useNavigate();
  const { setAuth } = useAuthStore();

  // Derive initial mode from route
  const [mode, setMode] = useState(location.pathname === '/signup' ? 'signup' : 'login');

  const [loginForm,  setLoginForm]  = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const switchTo = (m) => {
    setError('');
    setMode(m);
    // keep URL in sync without a hard nav
    window.history.replaceState(null, '', m === 'login' ? '/login' : '/signup');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      setAuth(MOCK_USER, 'mock-token-123');
      navigate('/app/dashboard');
      setLoading(false);
    }, 800);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      setAuth({ ...MOCK_USER, name: signupForm.name || MOCK_USER.name, email: signupForm.email || MOCK_USER.email, onboardingComplete: false }, 'mock-token-123');
      navigate('/onboarding/1');
      setLoading(false);
    }, 800);
  };

  const isLogin = mode === 'login';

  return (
    <div className="min-h-screen flex items-center justify-center p-4">

      {/* 85% width container */}
      <div
        className="glass relative w-full overflow-hidden rounded-3xl shadow-2xl"
        style={{
          maxWidth: '960px',
          minHeight: '580px',
          height: 'clamp(540px, 80vh, 680px)',
        }}
      >
        {/* ── Sliding colored panel ──────────────────────────────────── */}
        <div
          className="absolute top-0 h-full w-1/2 z-10 transition-all duration-700 ease-in-out"
          style={{
            left: isLogin ? '50%' : '0%',
            background: 'linear-gradient(135deg, #4F52D9 0%, #7C3AED 100%)',
          }}
        >
          <div className="h-full flex flex-col items-center justify-center px-10 text-white text-center">
            {isLogin ? (
              <>
                <div className="text-4xl font-bold mb-3">Welcome Back!</div>
                <p className="text-white/80 text-sm mb-8 leading-relaxed">
                  Pick up right where you left off.<br/>Your placement journey continues.
                </p>
                <p className="text-white/70 text-sm mb-4">Don't have an account?</p>
                <button
                  onClick={() => switchTo('signup')}
                  className="px-8 py-2.5 rounded-full border-2 border-white text-white font-semibold text-sm hover:bg-white hover:text-indigo-600 transition-all duration-200"
                >
                  Sign Up Free
                </button>
              </>
            ) : (
              <>
                <div className="text-4xl font-bold mb-3">Hello!</div>
                <p className="text-white/80 text-sm mb-8 leading-relaxed">
                  Join thousands of students cracking<br/>placements with a proven roadmap.
                </p>
                <div className="space-y-3 mb-8 w-full text-left">
                  {FEATURES.map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 text-sm text-white/90">
                      <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                        <Icon size={13}/>
                      </div>
                      {text}
                    </div>
                  ))}
                </div>
                <p className="text-white/70 text-sm mb-4">Already have an account?</p>
                <button
                  onClick={() => switchTo('login')}
                  className="px-8 py-2.5 rounded-full border-2 border-white text-white font-semibold text-sm hover:bg-white hover:text-indigo-600 transition-all duration-200"
                >
                  Log In
                </button>
              </>
            )}
          </div>
        </div>

        {/* ── Login form (left slot) ─────────────────────────────────── */}
        <div
          className="absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center px-10 transition-all duration-700 ease-in-out"
          style={{ opacity: isLogin ? 1 : 0, pointerEvents: isLogin ? 'auto' : 'none', transform: isLogin ? 'translateX(0)' : 'translateX(-30px)' }}
        >
          <Link to="/" className="text-2xl font-bold gradient-text mb-8 self-start">PPP</Link>
          <div className="w-full max-w-xs">
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-1">Log in</h2>
            <p className="text-[#3d4468] dark:text-[#8890A8] text-xs mb-6">Continue your placement prep</p>

            <GoogleBtn/>

            <Divider/>

            <form onSubmit={handleLogin} className="flex flex-col gap-3">
              {error && <ErrorBox msg={error}/>}
              <FieldInput label="Email" type="email" placeholder="you@example.com" value={loginForm.email} onChange={e => setLoginForm(f => ({ ...f, email: e.target.value }))}/>
              <div className="relative">
                <FieldInput label="Password" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={loginForm.password} onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))}/>
                <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 bottom-2.5 text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]">
                  {showPw ? <EyeOff size={14}/> : <Eye size={14}/>}
                </button>
              </div>
              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-xs text-indigo-500 hover:text-indigo-600">Forgot password?</Link>
              </div>
              <SubmitBtn loading={loading} label="Log In"/>
            </form>
          </div>
        </div>

        {/* ── Signup form (right slot) ───────────────────────────────── */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full flex flex-col items-center justify-center px-10 transition-all duration-700 ease-in-out"
          style={{ opacity: isLogin ? 0 : 1, pointerEvents: isLogin ? 'none' : 'auto', transform: isLogin ? 'translateX(30px)' : 'translateX(0)' }}
        >
          <Link to="/" className="text-2xl font-bold gradient-text mb-8 self-start">PPP</Link>
          <div className="w-full max-w-xs">
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-1">Create account</h2>
            <p className="text-[#3d4468] dark:text-[#8890A8] text-xs mb-6">Free forever · No credit card</p>

            <GoogleBtn/>

            <Divider/>

            <form onSubmit={handleSignup} className="flex flex-col gap-3">
              {error && <ErrorBox msg={error}/>}
              <FieldInput label="Full Name" type="text" placeholder="Vishnu Kumar" value={signupForm.name} onChange={e => setSignupForm(f => ({ ...f, name: e.target.value }))}/>
              <FieldInput label="Email" type="email" placeholder="you@example.com" value={signupForm.email} onChange={e => setSignupForm(f => ({ ...f, email: e.target.value }))}/>
              <div className="relative">
                <FieldInput label="Password" type={showPw ? 'text' : 'password'} placeholder="Min 8 characters" value={signupForm.password} onChange={e => setSignupForm(f => ({ ...f, password: e.target.value }))}/>
                <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 bottom-2.5 text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]">
                  {showPw ? <EyeOff size={14}/> : <Eye size={14}/>}
                </button>
              </div>
              <SubmitBtn loading={loading} label="Create Account"/>
            </form>

            <p className="text-center text-[11px] text-[#3d4468] dark:text-[#8890A8] mt-4">
              By signing up you agree to our{' '}
              <span className="text-indigo-500 cursor-pointer hover:underline">Terms</span> &amp;{' '}
              <span className="text-indigo-500 cursor-pointer hover:underline">Privacy Policy</span>
            </p>
          </div>
        </div>
      </div>

      {/* Mobile fallback links (panel hidden on small screens) */}
      <p className="absolute bottom-4 text-xs text-[#3d4468] dark:text-[#8890A8] sm:hidden">
        {isLogin
          ? <span>No account? <button onClick={() => switchTo('signup')} className="text-indigo-500 font-medium">Sign up</button></span>
          : <span>Have an account? <button onClick={() => switchTo('login')} className="text-indigo-500 font-medium">Log in</button></span>
        }
      </p>
    </div>
  );
}

/* ── Shared sub-components ──────────────────────────────────────────── */
function GoogleBtn() {
  return (
    <button type="button" className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-white/10 bg-white/70 dark:bg-white/05 text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] hover:bg-white dark:hover:bg-white/10 transition-colors mb-4">
      <svg width="16" height="16" viewBox="0 0 18 18"><path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/><path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/><path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/><path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/></svg>
      Continue with Google
    </button>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="flex-1 h-px bg-[#E2E6F0] dark:bg-white/10"/>
      <span className="text-[11px] text-[#3d4468] dark:text-[#8890A8]">OR</span>
      <div className="flex-1 h-px bg-[#E2E6F0] dark:bg-white/10"/>
    </div>
  );
}

function FieldInput({ label, ...props }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#1e2340] dark:text-[#9096B0] mb-1">{label}</label>
      <input
        className="w-full px-3 py-2 rounded-xl border border-[#E2E6F0] dark:border-white/10 bg-white/70 dark:bg-white/05 text-sm text-[#07090f] dark:text-[#F0F2FF] placeholder-[#C8D0E0] dark:placeholder-[#3A3E52] outline-none focus:border-indigo-400 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400/20 transition-all"
        {...props}
      />
    </div>
  );
}

function SubmitBtn({ loading, label }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold hover:from-indigo-600 hover:to-violet-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md mt-1"
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"/>
      ) : (
        <>{label} <ArrowRight size={14}/></>
      )}
    </button>
  );
}

function ErrorBox({ msg }) {
  return <div className="px-3 py-2 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 text-xs">{msg}</div>;
}
