import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../store/authStore';
import * as authService from '../services/authService';
import { toast } from 'react-hot-toast';
import { Code, Users, FileText, Activity } from 'lucide-react';

const FEATURES = [
  {
    icon: <Code className="w-6 h-6 text-indigo-500" />,
    title: 'Practice Tests',
    desc: 'AI-powered DSA, Aptitude, Interview tests'
  },
  {
    icon: <Activity className="w-6 h-6 text-emerald-500" />,
    title: 'Live Interviews',
    desc: 'Real interviewer AI practice'
  },
  {
    icon: <FileText className="w-6 h-6 text-amber-500" />,
    title: 'Resume Boost',
    desc: 'AI resume analyzer + rewriter'
  },
  {
    icon: <Users className="w-6 h-6 text-violet-500" />,
    title: 'Community',
    desc: 'Learn from seniors, share experiences'
  }
];

const STATS = [
  { label: 'Students', value: '500+' },
  { label: 'Questions', value: '1000+' },
  { label: 'Companies', value: '10+' },
];

export default function Landing() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const res = await authService.googleAuth({ access_token: tokenResponse.access_token });
        setAuth(res.data.user);
        if (res.data.needsProfile) {
          navigate('/onboarding/1');
        } else {
          navigate('/app/home');
        }
      } catch (error) {
        console.error('Google login error from backend:', error.response?.data || error);
        toast.error(error.response?.data?.message || 'Google sign in failed on server');
      } finally {
        setLoading(false);
      }
    },
    onError: (err) => {
      console.error('Google OAuth popup error:', err);
      toast.error('Google sign in popup failed or was closed');
    },
  });

  const GoogleButton = () => (
    <button
      onClick={() => googleLogin()}
      className="px-8 py-4 rounded-xl font-medium bg-white dark:bg-[#13151E] border-2 border-[#E2E6F0] dark:border-[#272A38] shadow-md hover:shadow-lg hover:border-indigo-500 dark:hover:border-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF] flex items-center gap-4 mx-auto"
    >
      <svg className="w-6 h-6" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      <span className="text-lg">Sign in with Google</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] text-[#07090f] dark:text-[#F0F2FF] flex flex-col font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      
      {/* HEADER SECTION */}
      <header className="pt-20 pb-16 px-6 text-center">
        <h1 className="text-6xl md:text-7xl font-extrabold gradient-text tracking-tight mb-4 drop-shadow-sm">
          PPP
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-[#1e2340] dark:text-[#E2E6F0]">
          Placement Prep Platform
        </h2>
        <p className="text-lg md:text-xl text-[#3d4468] dark:text-[#9096B0] max-w-2xl mx-auto">
          Master DSA, Interviews, Resume. Get hired.
        </p>
      </header>

      {/* MAIN CONTENT WRAPPER */}
      <main className="flex-1 flex flex-col items-center px-6 w-full max-w-6xl mx-auto space-y-24 pb-20">
        
        {/* TOP CTA - Prominent Google Login */}
        <section className="w-full flex flex-col items-center">
          <GoogleButton />
        </section>

        {/* FEATURE CARDS */}
        <section className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-[#13151E] p-6 rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] shadow-sm hover:shadow-md transition-shadow group flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feat.title}</h3>
                <p className="text-[#3d4468] dark:text-[#8890A8] text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* STATS ROW */}
        <section className="w-full border-t border-b border-[#E2E6F0] dark:border-[#272A38] py-12">
          <div className="flex flex-col md:flex-row justify-around items-center gap-8">
            {STATS.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-[#3d4468] dark:text-[#8890A8] uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="w-full text-center space-y-8 pb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to get placed?</h2>
          <GoogleButton />
          <p className="text-sm text-[#3d4468] dark:text-[#8890A8] font-medium">
            Free for all college students
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#E2E6F0] dark:border-[#272A38] py-8 px-6 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm font-semibold text-[#1e2340] dark:text-[#9096B0]">
            © {new Date().getFullYear()} PPP. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-[#3d4468] dark:text-[#8890A8] hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm">Privacy</a>
            <a href="#" className="text-[#3d4468] dark:text-[#8890A8] hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm">Terms</a>
            <a href="#" className="text-[#3d4468] dark:text-[#8890A8] hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm">Contact</a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-[#3d4468] dark:text-[#8890A8] hover:text-[#07090f] dark:hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-[#3d4468] dark:text-[#8890A8] hover:text-[#07090f] dark:hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* LOADING OVERLAY */}
      {loading && (
        <div className="fixed inset-0 bg-[#F8F9FC]/80 dark:bg-[#0C0E14]/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-[#13151E] p-8 rounded-2xl space-y-4 text-center shadow-xl border border-[#E2E6F0] dark:border-[#272A38] max-w-sm w-full mx-4">
            <div className="w-12 h-12 border-4 border-indigo-100 dark:border-indigo-900/30 border-t-indigo-600 dark:border-t-indigo-500 rounded-full animate-spin mx-auto" />
            <h3 className="text-lg font-semibold text-[#07090f] dark:text-[#F0F2FF]">Signing you in...</h3>
            <p className="text-sm text-[#3d4468] dark:text-[#8890A8]">First login may take a minute</p>
          </div>
        </div>
      )}
    </div>
  );
}
